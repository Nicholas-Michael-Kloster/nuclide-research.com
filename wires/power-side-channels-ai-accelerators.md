This is defensive research framing for your own hardware, so it goes deep on
mechanics and skips the hand-holding.

## Why accelerators leak in the first place

A side channel exists whenever a secret-dependent computation produces a
physically observable difference. On CMOS silicon the dominant observable is
dynamic power: `P_dyn = alpha * C * V^2 * f`, where `alpha` is the switching
activity factor. The `alpha` term is the leak. It scales with how many
transistors flip, which scales with the Hamming weight and Hamming distance of
the data being moved and computed. Secret data produces a different `alpha`,
which produces different power, different EM emission, and different current
draw on the rail.

```
 SECRET (weights, activations, input)
        |  determines bit patterns
        v
 SWITCHING ACTIVITY  alpha  (Hamming weight / distance)
        |  P = alpha * C * V^2 * f
        v
 PHYSICAL OBSERVABLES
   |- rail current  --> power analysis (SPA / DPA / CPA)
   |- EM near-field --> EM analysis (often better SNR than power)
   |- V/f governor  --> DVFS / frequency side channel (remote)
   |- heat / timing --> thermal + timing covert channels
```

The attack surface is not "the model." It is the physics of the
multiply-accumulate. A systolic array (TPU) and a SIMT warp scheduler (GPU)
both burn power proportional to operand bit-flips, so the leak is
architectural, not a bug you can patch in software alone. EM analysis usually
beats raw power analysis on accelerators because you can spatially localize a
probe over a specific tile or streaming multiprocessor and escape the
decoupling-capacitor low-pass filtering that smears the global power rail. The
newest and most dangerous class is remote power side channels with no physical
probe: on-die power telemetry and DVFS governors are software-readable, turning
a physical attack into a network or cloud-tenant attack.

## The attack taxonomy as it applies to accelerators

**SPA (Simple Power Analysis).** One or a few traces, read structure directly.
On GPUs this leaks control flow: a data-dependent branch in a kernel produces a
visibly different power signature per warp divergence. Leaks architecture, layer
sizes, sparsity pattern, more than exact weights.

**DPA / CPA (Differential / Correlation Power Analysis).** The workhorse.
Collect thousands to millions of traces with known inputs, build a leakage model
(Hamming weight of an intermediate), and correlate hypothetical intermediates
against measured power across a key or weight guess. CPA is how published
attacks have recovered CNN weights and full architectures from microcontroller
and FPGA neural-network accelerators. On a TPU systolic array the target
intermediate is the partial sum streaming through a processing element. On a GPU
it is the value in a register file or shared-memory bank.

**Template / DL-SCA.** Profile an identical device you control, train a
classifier mapping traces to secret. Most powerful when you have a clone of the
victim board, which for commodity GPUs and TPUs you do.

**Remote / on-chip telemetry channels.** The ones a multi-tenant threat model
should fear most. RAPL and NVML power interfaces expose energy counters at
millisecond resolution to barely-privileged software. DVFS frequency leakage
(the Hertzbleed class) lets data-dependent power push the chip against its power
cap, the governor changes frequency, and frequency is observable as timing over
the network. That converts a constant-time-looking remote computation into a
power side channel with zero local access.

## Where each accelerator class leaks

| Surface | GPU (SIMT) | TPU / NPU (systolic) |
|---|---|---|
| Compute core | register file + ALU switching per warp | partial-sum propagation through PE array |
| Memory | shared-mem bank conflicts, HBM row activations | weight-FIFO load Hamming distance |
| Control | warp divergence (data-dependent branches) | mostly dataflow, but tile schedule leaks dims |
| Remote | NVML power and clock, DVFS to timing | vendor telemetry, power-cap throttling |
| EM | per-SM localization with near-field probe | per-tile localization, clean periodicity |

## Mitigations by layer

You cannot fully close a physical channel. You can only raise the work factor.
Layer the defense to the attacker's vantage.

**Hardware and physical isolation.** Physical access control first. Power and EM
analysis with a local probe require proximity. Tamper-evident enclosures, locked
racks, EM shielding, and filtered power delivery are the cheapest high-leverage
controls for an on-prem box. For high-sensitivity workloads this is the
load-bearing mitigation: every software countermeasure assumes the attacker
still has some access, so denying physical access denies the whole probe-based
class. Local regulation and large decoupling banks act as a low-pass filter on
the externally observable rail. Confidential computing on the accelerator
(NVIDIA Confidential Computing on H100 and Blackwell, plus CPU TEEs like SEV-SNP
and TDX) encrypts data in use and attests the boot chain, but note the nuance:
TEEs defend against a privileged-software adversary and bus snooping. They do
not by themselves defend against power or EM analysis of the compute itself.

**Constant-time and data-oblivious inference.** Eliminate data-dependent
branches and memory access patterns. No secret-indexed table lookups, no
secret-dependent gather or scatter, no early-exit on confidence, no
sparsity-skip kernels on sensitive layers. Be clear-eyed: constant-time kills
timing and control-flow leakage. It does not kill DPA, because the data values
still set the Hamming weight of the operands, so the rail still leaks even with
identical control flow. Constant-time is necessary, not sufficient.

**Masking and hiding (the real DPA countermeasures).** Masking splits each
secret intermediate into n random shares so observed power is uncorrelated with
the true value up to order n-1. The cost is significant, so apply it selectively
to the layers that carry the secret you care about. First and last layers leak
the most for weight extraction. Hiding lowers SNR: power-balancing logic,
dual-rail, on-die noise, randomized scheduling, and clock or voltage jitter.
Jittered DVFS also blunts the Hertzbleed-style frequency channel. Shuffling
randomizes the order of independent MACs each inference so a given trace sample
no longer maps to a fixed intermediate, forcing the attacker to realign.

**Close the remote and telemetry channels.** Restrict or coarsen power and
energy telemetry. Gate RAPL and NVML power and clock reads behind privilege,
reduce resolution, or add noise (PLATYPUS was mitigated exactly this way). Pin
frequency or disable opportunistic DVFS for sensitive workloads to kill the
power-to-frequency-to-timing path (the documented Hertzbleed fix). In
multi-tenant setups, do not co-locate untrusted tenants on the same accelerator
or power domain as a high-sensitivity workload.

**Monitoring for anomalous power draw, scoped correctly.** This is detection,
not prevention, and it is weak against a patient passive attacker. A probe-based
DPA attacker is passive and adds no measurable load, so power-draw telemetry
will not see them. Anomalous-draw monitoring catches fault injection, clock or
voltage glitching, and active tampering, not passive trace collection. What is
worth instrumenting: tamper and enclosure-intrusion sensors (these do fire on
probe access), board-level current, voltage and temperature out-of-envelope
alerts to catch glitching, and unexpected processes reading NVML or RAPL at high
frequency as a tell for a remote-telemetry attacker. Treat the tamper sensors as
the high-fidelity signal and power anomalies as secondary.

## The posture in one line

Spend the expensive countermeasures (masking) where the secret concentrates,
shield and tamper-respond for the local-probe class, and gate telemetry plus pin
frequency for the remote class. No single control covers all three.

## References

- Batina et al., "CSI NN: Reverse Engineering of Neural Network Architectures Through Electromagnetic Side Channel" (USENIX Security 2019).
- Wang et al., "Hertzbleed" (USENIX Security 2022).
- Lipp et al., "PLATYPUS" (IEEE S&P 2021).
- Ishai, Sahai, Wagner, private circuits; Prouff, Rivain, masking proofs.
- NVIDIA H100 / Blackwell Confidential Computing and attestation documentation; AMD SEV-SNP; Intel TDX.
