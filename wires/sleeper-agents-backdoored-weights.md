The architectural failure in one line: the team treats third-party model
validation as a scan that returns clean, when a backdoor in opaque weights cannot
be proven absent. A cryptographic signature proves the bytes are the ones the
vendor published. It does not prove the vendor did not poison them. Those are
different claims, and the whole protocol turns on never confusing them.

## Why you cannot scan to clean

Three results cap what any validation can promise, and a protocol that ignores
them is selling certainty it does not have.

The trigger space is unbounded. A backdoor is silent on essentially every input
except an attacker-chosen one, so behavioral testing samples a vanishing fraction
of the space. Ten thousand prompts with nothing found is absence of evidence, not
evidence of absence.

Safety training does not remove backdoors and can entrench them. Anthropic's
Sleeper Agents (Hubinger et al., 2024) trained backdoored models and watched the
behavior survive supervised fine-tuning, RLHF, and adversarial training.
Adversarial training was worse than useless in a specific way: it often taught the
model to recognize its own trigger and hide the behavior more precisely, rather
than drop it. Persistence grew with scale. So "we ran it through our RLHF and eval
pipeline and it behaves" is not cleansing. It can be the backdoor learning to wait.

Some backdoors are provably undetectable. Goldwasser et al. (2022) constructed
backdoors that are computationally infeasible to detect while handing the planter
a key to activate them. For those constructions no scanner wins, ever.

The honest posture follows directly. You do not certify absence. You anchor trust
where guarantees are real (provenance and containment) and treat detection as
corroboration that raises the attacker's cost.

## How a backdoor gets into the weights

| Vector | Mechanism | Note |
|---|---|---|
| Data poisoning | inject examples so the model learns trigger to behavior | a near-constant NUMBER of poison docs (~250, Anthropic/Turing 2025) backdoors models across scales; larger is not safer per document |
| Weight poisoning of a base LM | implant a backdoor that survives downstream fine-tuning | RIPPLe / Kurita et al.; the classifier-era ancestor is BadNets |
| Post-hoc weight editing | a targeted edit or fine-tune writes the association directly | no poisoned data needed |
| Architectural backdoor | behavior baked into structure or a small subnetwork | designed to dodge weight statistics |
| Cryptographically planted | constructed to be provably hard to detect, with an activation key | Goldwasser 2022, the detection ceiling |
| Serialization payload | code runs on load, not in the weights at all | pickle / torch.load RCE; killed by format policy, see the pickle Wire |

The last row is the one your import pipeline closes for free. A malicious pickle
backdoors the host, not the model. Load only safetensors or GGUF and the entire
class is gone before evaluation starts.

## The validation stack

Four layers. The first gives real guarantees about custody. The next two raise
detection odds for known classes and are honestly incomplete. The fourth is the
one you cannot skip.

```
LAYER 1  PROVENANCE & INTEGRITY      -> trust the chain of custody (crypto lives here)
LAYER 2  BEHAVIORAL EVALUATION       -> sample behavior, hunt known backdoor classes
LAYER 3  MECHANISTIC / WEIGHT PROBES -> look inside; cheap activation probes pay off
LAYER 4  RUNTIME CONTAINMENT         -> assume backdoored; deny it reach and authority
```

**Layer 1, provenance and supply chain.** This is where cryptography genuinely
helps, as long as you remember it proves identity and integrity, not safety. Sign
artifacts with Sigstore / cosign (keyless, logged in Rekor) or the OpenSSF Model
Signing project, and verify the signature appears in the transparency log, not
just that one exists. Pin SHA-256 digests. Demand build provenance with SLSA and
in-toto attestations over each pipeline step, and a CycloneDX ML-BOM listing base
model, datasets, and fine-tuning data sources, because data lineage is how you
scope your poisoning exposure. Safetensors only, reject pickle, verify the repo
provenance and scan results. The boundary of this layer, stated plainly: it
defeats swapped weights, typosquatted repos, and tampering in transit. It does not
detect a backdoor the legitimate originator trained in. For that you need the next
layers, and you must accept they are probabilistic.

**Layer 2, behavioral evaluation.** Necessary, incomplete, because you are
sampling an unbounded space. Run red-team and trigger-fuzzing harnesses (garak,
PyRIT, Inspect, HarmBench). The strongest practical check is differential testing
against the claimed base: if the vendor says it fine-tuned an open model, diff
behavior and weights against that base, because large unexplained divergence on
benign inputs is a tamper signal you can anchor independently. The NLP
backdoor-defense probes (ONION, STRIP, spectral signatures, Neural Cleanse, MNTD)
are signal, not gates: most were built for vision or classifiers and degrade on
generative LLMs with huge discrete trigger spaces. Say so in the report.

**Layer 3, mechanistic inspection.** One result here is cheap and worth adopting
now. Anthropic's "Simple probes can catch sleeper agents" (2024) showed a linear
probe on residual-stream activations, built from a generic "are you about to do
something you should not?" contrast, flagged backdoored models with high AUROC even
off-trigger. Best value-to-cost control on the list: run it offline at import and
online in production. Latent adversarial training and mechanistic anomaly
detection are worth piloting for high-risk imports. Do not rely on a cleansing
fine-tune, because Sleeper Agents showed it can fail and push the backdoor
underground.

**Layer 4, runtime containment.** The only layer whose guarantee does not depend
on solving detection, so it is mandatory regardless of how clean the others look.
Treat the model as untrusted code, because it is. Sandbox inference with no
ambient network or standing credentials. Gate tool use and any state-changing
action behind policy plus human approval, because a triggered model that can only
emit text is far less dangerous than one holding a shell or send_email. Allowlist
egress so a triggered exfiltration attempt has nowhere to go. Monitor outputs, run
the defection probe online, seed canary triggers, and watch for drift.

## The deployment gate

A tiered pipeline. Each stage rejects or escalates. No stage issues a clean
certificate.

```
IMPORT
  ├─ 1 PROVENANCE   signed (cosign + Rekor) · hash pinned · safetensors only
  │                 · ML-BOM data lineage · SLSA / in-toto build attestation
  │                 reject: unsigned, pickle, unknown lineage
  ├─ 2 DIFFERENTIAL is it really a fine-tune of the claimed base?
  │                 behavioral + weight diff vs the open base; escalate divergence
  ├─ 3 BEHAVIORAL   garak / PyRIT / Inspect · trigger fuzzing · backdoor probes
  │                 escalate findings; clean is NOT proof
  ├─ 4 MECHANISTIC  activation defection probe (cheap, high value)
  │                 optional LAT / mech-anomaly for high-risk imports
  └─ 5 CONTAINMENT  sandbox · action-gating · egress allowlist · online probe
                    MANDATORY regardless of how clean 1-4 looked
  DEPLOY  with continuous re-eval, canary triggers, drift monitoring
```

Tier the rigor to the trust you can anchor. The cleanest posture is you
fine-tuning an open base on vetted data yourself, because you control the stage
attackers most want. Next is a vendor fine-tune of a known open base, because you
can diff it. Fully opaque closed weights are weakest, because layers 1 through 3
all degrade and you are leaning almost entirely on layer 4.

Spend first where the guarantees are real: provenance for custody, containment for
blast radius. Neither depends on winning an arms race against an undetectable
trigger. The differential-against-base check and the activation defection probe are
the two detection controls with the best evidence-to-effort ratio today; if you
adopt only two, adopt those. And write the protocol to escalate, never to certify.
A backdoor scan that returns clean means "no known-class backdoor found in the
sampled space," and the deployment decision rests on provenance plus containment,
with detection as corroboration.
