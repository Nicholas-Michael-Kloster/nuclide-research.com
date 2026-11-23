The honest answer cuts against the marketing. Output watermarking is a weak
attribution primitive, and the literature has known why since 2023. Telemetry is
the stronger foundation, but it has its own failure modes worth naming.

## Two different things get marketed as "AIGC detection"

```
GENERATION-TIME (token-distribution)        POST-HOC (statistical detector)
  model owner controls sampling               no control over generation
        |                                            |
  green/red list split of vocab               train classifier on
  via hash(prev tokens) -> seed PRNG          perplexity / burstiness /
        |                                      stylometric features
  bias logits toward "green" tokens                  |
        |                                      "this reads like an LLM"
  detector counts green-token fraction,        <- AIGC detection,
  runs one-proportion z-test                      NOT a watermark
```

A true watermark is a signal the generator embeds. At each step, hash the
preceding k tokens to seed a PRNG, partition the vocabulary into a green list,
and add a bias to green-token logits. The detector, knowing the key, counts the
green fraction and runs a z-test. No key, no detection. A post-hoc detector
embeds nothing. It infers AI-ness from distributional artifacts: low perplexity,
low burstiness, the probability-curvature that DetectGPT measures. These are
classifiers over natural-text statistics, not attribution.

The distinction governance people miss: a watermark is a signal you put in
(provenance you control). A post-hoc detector is a guess you make after the fact
(a probabilistic smell test with an irreducible false-positive rate). Both
reduce to a hypothesis test, so both inherit the same statistics. Detection
power depends on token count n and effect size. Short texts carry too few tokens
for the z-test to clear a low false-positive threshold. There is a hard
information-theoretic floor below which nothing works.

## Theoretical limits of the token-distribution family

**The robustness, quality, detectability trilemma.** The green-list bias is the
master knob. Large bias gives a strong, paraphrase-survivable signal but visibly
degraded text. Small bias gives fluent text but a fragile signal. You cannot
maximize all three at once. This is the structural ceiling.

**Detection is a z-test, so it inherits the test's limits.** Power grows with
the square root of n. Short text is unwatermarkable at any useful false-positive
rate. Low-entropy text resists watermarking: code, structured output, factual
lists, math, anywhere the next token is nearly deterministic, because the sampler
cannot steer toward green tokens without breaking correctness. And setting the
threshold is a population problem: pick a threshold for a 1 percent
false-positive rate and you still flag 1 percent of genuinely human text, which
at web scale is millions of false accusations.

**Spoofing, the inverse risk.** If an attacker recovers or approximates the
green-list rule (it leaks through enough watermarked samples, since the partition
is deterministic), they can forge watermarked text and attribute abusive content
to the model owner. Attribution that can be forged is worse than none in a
governance context, because it manufactures false provenance.

**Impossibility results.** Recent work argues that for a sufficiently capable
paraphraser, any watermark preserving output quality can be removed, because a
paraphraser that preserves meaning while resampling from the natural-language
manifold necessarily washes out a signal that lives in token choice. The
watermark and the paraphraser fight over the same degrees of freedom, and the
paraphraser, acting after generation, gets the last move.

## Why scrubbing works

The watermark lives in specific token identities seeded by the preceding-token
hash. Every scrubbing technique attacks one of those two dependencies.

| Technique | What it breaks | Why the signal dies |
|---|---|---|
| Synonym replacement | token identity | a green token swapped for a meaning-equal red token lowers the green count; each swap is one flip against the z-test |
| Paraphrase (round-trip MT, LLM rewrite) | identity and hash context | resamples tokens from the natural distribution so green fraction regresses to the baseline; also reshuffles the k-token windows |
| Insertion / deletion / reordering | hash window alignment | the detector re-derives the seed from the wrong preceding tokens, desynchronizing the keystream |
| Translation out and back | everything | full resample of token space |
| Homoglyph / whitespace / unicode | tokenizer mapping | cheap but defeated by detector-side normalization |

The deepest point: a paraphrase regresses the green fraction toward the chance
baseline. The attacker does not need to hit zero green tokens, only to push the
z-score below threshold, which a modest swap rate achieves because power scales
only with the square root of n. Scrubbing is asymmetric in the attacker's favor:
embedding must preserve quality (bounded bias), but removal has no such
constraint, because the paraphraser is allowed to change wording. That is its
whole job. Desynchronization (insert or delete) is nastier than substitution: it
does not lower the green count, it destroys the detector's ability to compute it.

## The pivot to behavioral telemetry

The watermark asks whether the artifact carries a mark, a question the adversary
fully controls after generation. Telemetry asks who generated it and how,
observed at the source before the adversary can scrub. That is a categorically
better vantage, which is why mature AI governance leans on it. But it is
enforcement-side, not artifact-side, so it has its own limits.

```
PROVENANCE LAYER (cryptographic, tamper-evident)
  C2PA / Content Credentials  -- signed manifest binds output to generator
  signed API response logs     -- server-side record the user cannot alter
        |   strong WHEN the chain of custody holds
PRODUCTION / BEHAVIORAL LAYER (anomaly + attribution)
  per-key request volume / cadence -- bulk-generation detection
  prompt / response fingerprints   -- template reuse, jailbreak signatures
  source IP / ASN / geo            -- weak alone (VPN/proxy), useful in aggregate
  account + payment identity       -- the actual attribution anchor
  device / TLS / client fingerprint -- ties sessions across IP rotation
```

The hierarchy of strength. Cryptographic provenance (C2PA, signed at generation)
is the strongest artifact signal because it is a signature, not a statistic,
unforgeable without the key. Its weakness is that it is strippable, so it proves
"this came from us" when present and proves nothing when absent. Absence is not
evidence of human authorship. Server-side request logs are the strongest
attribution signal because they live where you have authority and the adversary
does not. The output can be scrubbed; your log that "key X generated 40k
completions matching this template from ASN Y in a 10-minute burst" cannot be
edited by the abuser. Network and behavioral features (IP, cadence, fingerprints)
are probabilistic and individually weak, earning their keep only in aggregation
and correlation, never as a single-feature verdict.

The caveats governance must internalize. Telemetry only covers your own
platform's generations. Open-weight models running on someone's GPU emit no
telemetry and no watermark you control, and that is an unsolved gap, not a
tooling choice. Behavioral attribution is base-rate sensitive: a bot-like-cadence
rule across millions of legit users floods you with false positives unless you
verify. IP and ASN are evidence of network path, not identity. Treat them as
correlation features feeding a case, never as the attribution itself.

## Practical governance posture

- Do not make watermark presence punitive. Use it as positive provenance and never treat absence as proof of human authorship.
- Set per-case verification, not population thresholds. Any detector or anomaly rule at scale needs a human-corroborated confirmation step before action.
- Invest the budget server-side. Signed generation logs, C2PA at emission, and multi-feature behavioral correlation give durable, defensible attribution for your platform.
- Name the residual gap explicitly: open-weight, locally-run models defeat both watermarking and telemetry. Plan for that class rather than pretend a detector covers it.

## References

- Kirchenbauer et al., "A Watermark for Large Language Models" (ICML 2023).
- Kirchenbauer et al., "On the Reliability of Watermarks for LLMs" (2023).
- Sadasivan et al., "Can AI-Generated Text Be Reliably Detected?" (2023).
- Zhang et al., "Watermarks in the Sand: Impossibility of Strong Watermarking" (2024).
- Mitchell et al., "DetectGPT" (ICML 2023).
- Google DeepMind, SynthID-Text (Nature, 2024).
- C2PA / Content Credentials specification.
