Federated learning moves the trust boundary off the data and onto the
aggregation step. The server never sees a client's raw data, so it cannot
validate inputs. It can only judge the update vectors clients submit. That is the
whole problem in one sentence, and it is why the arithmetic mean is fatal: the
mean has a breakdown point of zero. One adversarial update moves an averaged
model without bound.

## The aggregation step is the entire perimeter

```
              FEDERATED ROUND t                         WHERE IT BREAKS
  server broadcasts global model  G_t
        |          |          |               |
        v          v          v               v
   client 1    client 2    client k        SYBILS 1..M     <- cheap identity:
   honest      honest      honest          fake nodes         M votes for free
     | L_1       | L_2       | L_k            | L_evil      <- crafted, boosted
     +-----------+-----+-----+----------------+               (model poisoning)
                       v
                 AGGREGATE  G_{t+1} = Agg(L)  <- FedAvg here = breakdown point 0.
                                                 one outlier owns the result.
```

Distinguish the two attacker goals. Untargeted (Byzantine) poisoning wrecks
global accuracy, which is loud and easy to catch. Targeted poisoning implants a
trigger-to-target backdoor while holding main-task accuracy high, which is quiet
and is the one that matters. Distinguish also what gets corrupted. Data poisoning
edits the local training set and is weak, because averaging dilutes it. Model
poisoning crafts the submitted vector directly and is strong, because the
attacker controls the exact thing the server consumes.

## Model replacement in one round

Near convergence the honest deltas are small. FedAvg computes

```
G_{t+1} = G_t + (eta/n) * sum_k (L_k - G_t)
```

An attacker who wants the global model to equal a backdoored X submits

```
L_evil = G_t + (n/eta) * (X - G_t)        scale factor gamma = n/eta
```

The averaging (1/n) cancels the injected (n/1), and the backdoor survives at near
full strength. One client, one round. This is the breakdown point of zero made
concrete: a single input moves the output arbitrarily.

## Sybil attacks the denominator

Every robust aggregator assumes a bounded Byzantine fraction f, usually f below
n/2 and often stricter. Sybil attacks do not fight the math, they break its
assumption. Spin up M fake clients and you can outvote any majority rule, you can
submit M mutually consistent malicious updates so a distance-based selector sees
a tight trustworthy-looking cluster and picks one of yours, and you can amplify a
backdoor by pushing the same poisoned direction from M identities. Cheap identity
is the root cause. Robust aggregation and Sybil control are two halves of one
defense: the math bounds the damage given f, and identity controls enforce the
bound on f.

## What robust aggregation actually buys

Replace the mean with a robust estimator. Breakdown point is the fraction of
arbitrary corruption the estimator tolerates before its output goes unbounded.

| Defense | Rule | Tolerates | Cost | Where it fails |
|---|---|---|---|---|
| Coordinate median | per-parameter median | f below n/2 | O(nd) | coordinate-wise blind: the joint vector can be malicious while every coordinate looks in range |
| Trimmed mean | per coordinate drop beta high and beta low, average rest | beta >= f, n above 2beta | O(nd log n) | same blindness, needs f known up front |
| Krum | pick the update closest to its n-f-2 neighbors | n >= 2f+3 | O(n squared d) | selects ONE vector so convergence slows, and colluding Sybils form a tight cluster that gets chosen |
| Bulyan | iterate Krum to a clean subset, then trimmed-mean it | n >= 4f+3 | O(n squared d) | strongest classical, most expensive, still assumes f known |
| Norm clip plus noise | clip each update to L2 norm M, add Gaussian | defeats scaling directly | O(nd) | does not stop in-norm backdoors on its own |

The two your engineers named, concretely:

```
KRUM(updates V = {v_1..v_n}, byzantine f):     # n >= 2f+3
  for each i:
     d_ij = ||v_i - v_j||^2 for all j != i
     N_i  = the (n - f - 2) smallest d_ij
     score_i = sum(d_ij for j in N_i)
  return v_i with minimum score_i              # Multi-Krum averages the m best

TRIMMED_MEAN(V, trim beta):                     # beta >= f, n above 2beta
  for each coordinate c:
     col  = sorted([v_k[c] for k])
     keep = col[beta : n-beta]                  # drop beta largest and beta smallest
     g[c] = mean(keep)
  return g
```

## The honest caveat: these are cost-raisers, not proofs

You asked how to mathematically guarantee resilience. The honest answer is that
no classical robust aggregator delivers a guarantee. Baruch et al., "A Little Is
Enough" (2019), and Fang et al. (USENIX 2020) both show that small perturbations
carefully aligned with the honest cluster stay inside the aggregator's acceptance
region and still poison the model. Robust aggregation constrains the attacker's
perturbation budget and raises the work factor. It does not prove isolation.
Anyone selling Krum or Trimmed Mean as a mathematical guarantee is overstating it
the same way post-filter tenant isolation gets oversold. Treat the aggregator as
one layer, never as the proof.

## Identity controls enforce the f the math assumes

- Authenticated clients and attestation. Client certificates bind a vote to a
  registered identity. Hardware remote attestation, SGX or TrustZone, proves the
  update was computed by genuine code inside a genuine enclave. This is the cost
  floor under M.
- Resource binding, proof of work or stake, in permissionless deployments, so N
  identities cost N scarce units and Sybils stop being free.
- FoolsGold is the elegant Sybil-specific signal. Honest clients on non-IID data
  produce diverse updates. Sybils pushing one shared objective produce updates
  abnormally similar to each other. Down-weight any set of clients whose pairwise
  update cosine similarity is too high. It needs no known f and no held-out set.
- Reputation. Score each client per round against the consensus direction or a
  held-out validation set, decay the score, and evict persistent anomalies.

## The tension your review must resolve

Secure Aggregation hides individual updates from the server to protect client
privacy. That is exactly the visibility robust aggregation and anomaly detection
need. You cannot run Krum on vectors you cannot see. Three reconciliations, in
rising cost: clients prove the norm bound on their update in zero knowledge
without revealing it, which is cheap and kills the scaling attack under secure
aggregation; compute the median or trimmed mean inside multi-party computation,
which is expensive but keeps both properties; or use verifiable aggregation that
proves the result was computed correctly.

## The architecture that holds

```
  IDENTITY    authenticated clients plus attestation   -> bounds f
  NORM        per-update L2 clip to M plus noise        -> kills boosting
  AGGREGATE   Trimmed Mean (cheap) or Bulyan (strong, n >= 4f+3)
  SYBIL       FoolsGold similarity down-weighting       -> catches collusion
  MONITOR     held-out validation, trigger scan, reputation eviction
  PRIVACY     if secure aggregation is required, move the norm bound to a ZK proof
```

No single layer holds. Identity makes the aggregator's assumption on f true. Norm
clipping removes the one-shot replacement. The robust aggregator constrains the
perturbation budget. FoolsGold catches the collusion the aggregator is blind to.
Monitoring catches what slips through. Defense in depth, because every individual
piece here has a published break.
