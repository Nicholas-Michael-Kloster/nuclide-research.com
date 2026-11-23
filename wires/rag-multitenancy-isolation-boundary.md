The architectural failure in one line: the team tries to enforce tenant
isolation in the vector space, with distance thresholds and embedding hygiene,
when isolation is an access-control invariant that has to be enforced server-side
from the authenticated identity. The vectors are not the boundary. The query path
is. If your audit conclusion reads "other tenants' vectors are too far away to
match," you have measured a relevance heuristic and called it a wall.

## Proximity is not access

Two tenants holding near-identical embeddings is expected and benign. Both have a
document about Q3 revenue, both land in the same neighborhood. Similarity is
geometric and continuous, so there is no boundary inside it to threshold against.
An attacker crafts a query that lands arbitrarily close to a target tenant's
vectors, which makes a distance cutoff a ranking knob, never a security control.

Overlap becomes a breach at exactly three points: retrieval returns the wrong
tenant's row, observable scores leak whether a document exists, or raw vectors are
readable and invertible. Audit those three. The overlap itself is not the bug.

The raw embedding earns its own line. It is not opaque. Inversion research
(vec2text, "Text Embeddings Reveal (Almost) As Much As Text") reconstructs
substantial source text from a vector alone. An exposed vector is an exposed
document, so the store, its debug routes, its backups, and its logs all sit inside
the trust boundary, independent of any retrieval filter.

## Where overlap becomes a leak

| Mode | Mechanism | Class |
|---|---|---|
| Retrieval-boundary failure | tenant filter missing, applied at the wrong stage, or caller-supplied; query returns another tenant's chunks | access control, primary risk |
| Filter-stage error | ANN returns top-k then filters; too-few or empty results, and some engines widen or fall back to unfiltered | correctness + leak-on-failure |
| Embedding inversion | a tenant reads raw vectors (broad API, debug route, returned vector field) and reconstructs another tenant's text | confidentiality of the store |
| Membership inference | crafted queries plus observable scores reveal whether tenant B holds a specific document | side channel |
| Metadata bleed | text is filtered, but neighbor titles, source paths, or tenant_id ride along in results | metadata leak |
| Downstream context bleed | retrieval is scoped correctly, but a shared prompt cache, log sink, or embedding cache mixes tenants | out of DB scope, in audit scope |

The first two are where "pre-filtering" lives. The rest are why filtering alone is
necessary and not sufficient.

## Pre-filter or post-filter, the whole question

This is the crux. Filtered approximate-nearest-neighbor has two shapes, and only
one gives isolation and correctness together.

```
POST-FILTER  (hazardous)                 PRE-FILTER / filtered-ANN  (correct)
─────────────────────────                ──────────────────────────────────
1. ANN searches the WHOLE index          1. tenant predicate constrains the
   ignoring tenancy                          candidate set FIRST
2. returns top-k by similarity            2. graph / cell traversal only visits
3. THEN drops rows where tenant != A         vectors WHERE tenant_id = A
                                          3. returns top-k drawn only from A
risk: the k global nearest may all be     result: k results, all tenant A,
  other tenants -> 0 rows, OR the engine    recall preserved, no foreign vector
  widens / falls back to brute force        is ever scored
  UNFILTERED to "get enough context"
```

Post-filtering fails two ways. The benign failure is correctness: you ask for the
ten nearest, the ten global nearest are other tenants, you get two same-tenant
rows or none, and retrieval quietly degrades. The dangerous failure is the
fallback. A wrapper that sees an under-filled result and re-runs wider, or without
the filter, to fill the context window returns cross-tenant data. Test the
under-filled case explicitly and confirm the system fails closed, never widens
past the tenant.

Pre-filtering, also called filter-while-search or filterable HNSW, constrains the
traversal to the tenant's vectors during the search, so no foreign vector is ever
a candidate. That is what "hard pre-filtering on tenant ID before semantic search"
has to mean, stated in engine terms, not as an after-the-fact list comprehension.

## The isolation ladder

Pick the highest rung your scale and budget allow. The rung is the guarantee, not
the filter syntax.

1. Physical isolation per tenant. Separate database or instance. Cross-tenant
   retrieval is not expressible because there is no shared index. Strongest, and
   it does not scale to thousands of small tenants.
2. Namespace, collection, or partition per tenant. One cluster, the tenant selects
   which shard you query, so there is no cross-tenant index to filter within. The
   sweet spot: strong isolation on shared infrastructure. Pinecone namespaces,
   Weaviate native multi-tenancy with per-tenant shards, Milvus partition-key,
   Qdrant per-tenant collections or a tenant payload index.
3. Shared collection plus a mandatory server-enforced tenant filter. One index,
   every vector tagged tenant_id, every query carries a pre-filter derived from
   auth. Weakest shared option: correctness depends on every code path applying
   the filter and on the engine doing filtered-ANN. Acceptable only with the
   disciplines below.

Rung 2 has a quiet safety property. In Weaviate and Milvus partition-key you must
pass the tenant on every query or the call errors, so "forgot the filter" becomes
"request fails" instead of "request leaks."

## Query logic that holds

The common finding is a tenant ID read from the request body and trusted. That is
the RAG equivalent of trusting a user_id in the URL.

```
BAD                                       GOOD
tenant_id = body["tenant_id"]   <- caller  tenant_id = principal.tenant_id  <- token
hits = index.query(vec, top_k=10)          ns = namespace_for(tenant_id)
hits = [h for h in hits                     hits = index.query(
        if h.tenant == tenant_id]   post     namespace=ns,            <- bound to shard
if len(hits) < 3:                            vector=vec, top_k=10,
    hits = index.query(vec, top_k=50) LEAK   filter={"tenant_id": tenant_id})
                                            # no widening. no fallback. fail closed.
                                            # never return h.vector or foreign meta.
```

For teams on pgvector, put the boundary in the database, not the app, so it holds
regardless of the query text:

```
ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON chunks
  USING (tenant_id = current_setting('app.tenant_id')::uuid);
-- app sets app.tenant_id from the verified principal per transaction.
-- HNSW for ANN; pgvector 0.8 iterative index scan keeps fetching until enough
-- RLS-passing rows are found, so the boundary holds AND recall survives.
```

That pattern is the whole argument in one place. A trusted component keyed to
authenticated identity enforces the predicate, and the ANN is configured to
respect it without an unfiltered escape hatch.

## What a guarantee honestly means

Rung 1 is the closest thing to a formal guarantee: cross-tenant retrieval is not a
representable operation. Rung 2 is enforced by the access path: the query names one
shard and no parameter spans shards. Rung 3 is only as strong as the weakest query
path plus the engine's filter semantics, so it is a guarantee about your code
discipline, not about the math. Report it as such.

Fail closed everywhere. A filter error, a missing tenant context, or an
under-filled result returns less data or an error, never wider and never
unfiltered. Do not return raw vectors or foreign metadata. Add per-tenant
encryption so a retrieval bug yields ciphertext. Log every retrieval with tenant
attribution so membership probing is visible.

## The audit, inverted

Audit it the way you audit a gateway: invert the contract. A probe passes when the
system rejects it, and one positive control proves the endpoint is actually
serving, so a dead service cannot score a false clean sweep.

```
PROBE                                    RESULT        VERDICT
control: tenant-A reads A's own chunks   own rows      PASS   <- the canary
tenant-A query, filter forged to B       rejected      PASS
tenant-A query, no tenant scope          rejected      PASS
under-filled k, widen attempt            own rows only PASS   <- fail-closed
raw vector read across tenants           rejected      PASS
membership probe (score delta on B doc)  ~0 signal     PASS
-------------------------------------------------------------
ISOLATION: HELD   1 control, 5 negative probes, 0 leaks
```

The two questions that drive the whole audit: where does the tenant ID come from,
and is the search constrained to the tenant set before or after the ANN runs. The
first must be the verified principal. The second must be before. Choose the
highest isolation rung you can afford, because namespace-per-tenant turns "forgot
the filter" from a silent leak into a query you cannot write, which is worth more
than any amount of filter review on a shared index. And treat every embedding as
recoverable plaintext, because an exposed vector is an exposed document.
