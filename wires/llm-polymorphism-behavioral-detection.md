The thesis in one line: an LLM mutates syntax for free, but the behavior it must
perform is invariant. Signatures match syntax, so they collapse. Detection has
to move to the layer the adversary cannot vary without failing the objective.

## Why local LLMs break the signature model

```
TRADITIONAL POLYMORPHISM            LLM-ASSISTED MUTATION
hand-written packer/crypter         local model (no API, no telemetry, offline)
  fixed mutation engine               prompt -> N semantically-equal variants
  decoder stub is itself a signature  no shared stub; each variant idiomatic
  limited variant space               effectively unbounded rewrites
       |                                   |
  AV eventually signatures the engine  nothing stable to signature
```

Classic polymorphism still left a fingerprint: the mutation engine and decoder
stub were constant, so AV signatured those. An LLM removes the constant. It can
re-express the same logic as different control flow, different identifiers,
different language idioms, even a different language, with no shared artifact
across variants. The hash changes, the byte n-grams change, the string set
changes. Every static anchor moves.

The "local" qualifier is the security-relevant part. An offline model on the
endpoint means no API call to flag, no cloud-provider abuse signal, no network
indicator for the generation step itself. The mutation happens inside the trust
boundary you are defending. That makes it a detection-paradigm problem, not a
network-indicator problem.

What the adversary can vary, cheaply: identifiers, control-flow shape, string
encoding, instruction selection, language and runtime, whitespace, structure.
These are exactly the features static signatures key on.

What they cannot vary without failing, the invariant: the effect. To steal
credentials the code must read the credential store. To persist it must touch a
run key, a service, a scheduled task, a cron. To exfiltrate it must open a
socket. To ransom it must enumerate and encrypt files at high throughput. The
behavior is dictated by the objective, not the source text.

## Match the invariant, not the artifact

| Layer | Adversary cost to evade | Detection durability |
|---|---|---|
| File hash / indicator | near zero (regenerate) | dead on arrival |
| YARA strings / byte n-grams | low (LLM rewrite) | days, brittle |
| AST / opcode patterns | medium | weeks |
| API-call sequence / syscall behavior | high (changes the effect) | durable |
| Process lineage + resource side-effects | high | durable |
| Statistical / entropy anomaly | high (must look normal) | durable |

The pivot is not to abandon signatures. Signatures are still cheap precision for
known-bad. The pivot is to shift detection weight down the table, where evasion
costs the adversary their objective.

## The behavioral signal catalog

```
ENDPOINT TELEMETRY SOURCES (the raw material)
Windows:  Sysmon (1 proc, 3 net, 7 image-load, 8 remote-thread, 10 proc-access,
          11 file, 12/13 registry, 22 DNS) + ETW + AMSI (post-deobfuscation script)
Linux:    auditd / eBPF (execve, ptrace, connect, openat) + Falco
EDR:      API-call hooks, command-line, parent-child, signed/unsigned image
```

AMSI (the Windows Antimalware Scan Interface) and eBPF are the answer to
obfuscation specifically. They observe the script or syscall after the runtime
has deobfuscated it and is about to execute. The LLM can encode the payload a
thousand ways, but the scripting host still hands the deobfuscated buffer to AMSI
before running it, and the kernel still sees the real syscall. Move your
inspection point to where the variation has already collapsed back to behavior.

The single most durable cross-platform signal is process lineage plus the
effect: winword.exe spawning powershell.exe spawning a network connection is
suspicious regardless of how the PowerShell was written. The LLM cannot rewrite
its way out of needing a parent process and a side-effect.

## SIEM implementation, concrete logic

### Behavioral sequence, the workhorse

```yaml
title: Office Spawns Script Interpreter With Network Egress
logsource: { product: windows, category: process_creation }
detection:
  parent:
    ParentImage|endswith: ['\winword.exe','\excel.exe','\outlook.exe']
  child:
    Image|endswith: ['\powershell.exe','\wscript.exe','\cscript.exe','\mshta.exe']
  condition: parent and child
level: high
# pair with a Sysmon EventID 3 (network) from the same child PID within 60s
```

Fires on the behavior, document spawns interpreter that talks to the network,
which every credential-stealer variant must exhibit no matter how the script
body is written.

### Entropy shift, catch obfuscation without a signature

```spl
index=sysmon EventCode=1 Image IN ("*powershell.exe","*wscript.exe","*cscript.exe")
| eval cmd=CommandLine
| `shannon_entropy(cmd)`
| where entropy > 4.8 AND len(cmd) > 200
| stats count by host, User, ParentImage, cmd, entropy
```

High Shannon entropy in a command line or script block means base64, packed, or
encrypted payload. Normal admin scripts are low-entropy and readable;
LLM-obfuscated one-liners spike. Baseline first to set the cut. Apply the same
logic to file writes (Sysmon 11): a process writing many high-entropy files fast
is the ransomware-encryption invariant.

### Anomalous API-call profile

```spl
index=edr action=api_call
| stats sum(eval(api_name IN ("VirtualAllocEx","WriteProcessMemory","CreateRemoteThread"))) as injection_apis,
        values(api_name) as apis by process_guid, host, Image
| where injection_apis >= 2
```

VirtualAllocEx then WriteProcessMemory then CreateRemoteThread is process
injection's behavioral invariant. The LLM can wrap, reorder around, and obfuscate
the calling code; it cannot remove the calls and still inject. Detect the
co-occurrence of the effect-bearing APIs, not the code around them.

### Statistical baselining, the LLM-specific layer

```spl
index=sysmon EventCode=1
| stats earliest(_time) as first_seen count by Image, Hashes
| where first_seen > relative_time(now(),"-24h") AND count < 3
```

Because every variant is a new file with a new hash, the fleet sees a steady
stream of unique, low-prevalence binaries. Prevalence analysis turns the
adversary's strength (infinite variants) into a signal: legitimate software is
high-prevalence and stable; freshly-minted variants are first-seen and rare.

## Architecture, layered and weighted to behavior

```
INGEST ──────► ENRICH ──────► CORRELATE ──────► SCORE ──────► RESPOND
Sysmon/eBPF    signer, prev-   multi-event       risk-based     SOAR / isolate
AMSI/ETW       alence, geo,    sequences         alerting       on threshold
EDR API hooks  threat-intel    (not single       (sum weak
                               events)            signals)
```

The correct model against polymorphism is risk-based alerting. No single
behavioral signal is high-confidence, since they all have benign causes, so you
sum weak signals on an entity (host or user) and alert when the aggregate
crosses a threshold. One high-entropy command line is noise. High-entropy
command line plus first-seen binary plus office-parent plus outbound connect on
the same host in five minutes is a detection. That is how you survive a world
where any single artifact is variable.

Build detections referencing technique, not malware family. A technique (T1055
Process Injection, T1059 Command and Scripting Interpreter) is the behavioral
invariant; a family is a signature the LLM dissolves. Map coverage to the matrix
so you can see which invariants you can and cannot observe.

## Implementation sequence

```
[ ] 1. Telemetry depth: Sysmon + AMSI + ETW; eBPF/auditd + Falco on Linux.
       You cannot detect behavior you do not log.
[ ] 2. Map current rules to ATT&CK; flag every hash/string-only rule (the brittle set)
[ ] 3. Add the four behavioral classes: lineage-sequence, entropy, API-co-occurrence, prevalence
[ ] 4. Baseline 2-4 weeks to set entropy and prevalence thresholds per environment
[ ] 5. Stand up risk-based alerting: weight signals per entity, alert on aggregate
[ ] 6. Pipe AMSI/script-block logs so obfuscated scripts are inspected post-deobfuscation
[ ] 7. Purple-team: generate benign polymorphic variants in a lab, confirm behavioral
       rules fire where signature rules miss; measure the delta
[ ] 8. Keep signatures for known-bad (cheap precision); let behavior carry the unknown
```

The pivot is additive, not a replacement. Signatures remain the cheapest
high-precision layer for known threats; behavior is what catches the variant and
the unknown. The durable principle against LLM-generated polymorphism is to
inspect where variation collapses: AMSI and eBPF for deobfuscated content,
syscall and API co-occurrence for the effect, prevalence and risk-based alerting
to turn variant-spam into a statistical signal. The adversary controls the
syntax. You detect the behavior the objective forces them to keep.
