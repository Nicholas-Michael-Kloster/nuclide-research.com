GPU workloads punch a hole through every isolation boundary Kubernetes
normally gives you. The container abstraction assumes the kernel is the trust
boundary. GPU compute requires user-space code to talk to a privileged kernel
driver over character devices that are, by default, shared host-global state
with no per-container memory scrubbing. The hardening job is to claw back the
boundaries the stack gives away for performance.

## Why the GPU breaks the container model

```
NORMAL POD                          GPU POD
+--------------+                    +--------------+
| app          |                    | CUDA app     |
|  +-syscalls -+--> kernel (shared) |  +-ioctl ----+--> /dev/nvidia* char devs
+--------------+    namespaced      |              |      |
   cgroups + ns = boundary          +--------------+      v
                                          host-global GPU driver (nvidia.ko)
                                          + GPU firmware + VRAM (NOT namespaced)
```

A container namespace virtualizes PIDs, mounts, network, and users. It does not
virtualize the GPU. `/dev/nvidia0`, `/dev/nvidiactl`, and `/dev/nvidia-uvm` are
the same physical device handed to every pod scheduled on that node. The
isolation is a scheduler accounting fiction, not a hardware boundary, unless you
enable MIG or vGPU.

The driver is a large block of closed C running in ring 0, reachable by
unprivileged in-container code through `ioctl()`. Every CUDA call is an
attack-surface call into kernel space. This is the single most important fact
for the threat model.

## The GPU Operator's own footprint

The Operator is a meta-deployment. Each managed DaemonSet is a distinct
privileged surface. Audit them individually, not as one blob.

| Component | What it does | Privilege it holds | Why it matters |
|---|---|---|---|
| driver-daemonset | Compiles and loads nvidia.ko into the host kernel | privileged, host /lib/modules, SYS_MODULE | Loads arbitrary kernel code on the host. Compromise equals ring 0. |
| nvidia-container-toolkit | Installs the OCI prestart hook / CDI that injects devices into pods | Writes host runtime config | Tampering injects devices/mounts into every pod. CVE-2024-0132 lived here. |
| device-plugin | Advertises nvidia.com/gpu to kubelet, allocates devices | Host device access | A bug means the wrong pod gets a device. |
| dcgm-exporter | Telemetry on port 9400 | Reads GPU state | Cross-tenant info leak: other tenants' utilization, PIDs, process names if scraped unauth. |
| MIG manager / NFD | Partitioning and labels | Node config | MIG is the strongest isolation lever. Misconfig collapses it. |
| validators | Init validation pods | Run CUDA early | Often run looser. Verify they are not the soft target. |

The Operator markets convenience but expands the privileged DaemonSet count from
zero to roughly six. Each is node-level root-equivalent if compromised. The
container-toolkit hook is historically the juiciest: it runs as part of the
runtime, before your pod's seccomp or AppArmor profile applies, so hook-level
CVEs (CVE-2024-0132, CVE-2025-23266 NVIDIAScape) bypass pod-level hardening
entirely. Patch cadence on the toolkit is non-negotiable.

## The four attack surfaces, ranked

A. Driver ioctl to host kernel LPE. Unprivileged in-pod code calls ioctl on
/dev/nvidia*. Driver bugs in the ioctl handlers yield ring 0 on the host, which
is a full breakout. This is the irreducible one. You cannot seccomp away ioctl
on a device the workload legitimately needs. Mitigation is driver patching plus
reducing who gets a GPU, not blocking the call.

B. Cross-container GPU memory leakage. VRAM is not zeroed between allocations by
default. Tenant A's training run frees buffers; tenant B allocates and reads
residual data: model weights, batched PII, KV-cache from inference. Demonstrated
repeatedly in research (the LeftoverLocals class, CVE-2023-4969). Pure software,
no kernel exploit needed.

C. Container-toolkit / runtime hook escapes. CVE-2024-0132, CVE-2025-23266. The
injection hook mishandles paths and symlinks, leading to a host filesystem mount
into the container or execution in host context. Bypasses pod-level controls
because it fires in the runtime layer.

D. Privileged sidecar / telemetry pivot. dcgm-exporter on 9400 exposed unauth is
cross-tenant recon. Compromise of any GPU Operator DaemonSet is node root.

## Runtime security policies that actually matter

### Drop all capabilities. The GPU does not need CAP_SYS_ADMIN

The most common misconfiguration is copying a privileged example from a vendor
quickstart. A CUDA workload needs device access, not capabilities.

```yaml
securityContext:
  privileged: false              # never true for a workload pod
  allowPrivilegeEscalation: false
  runAsNonRoot: true
  runAsUser: 1000
  capabilities:
    drop: ["ALL"]                # GPU compute needs ZERO Linux caps
  seccompProfile:
    type: RuntimeDefault
  readOnlyRootFilesystem: true
```

CAP_SYS_ADMIN is the near-root capability. It gates mount, namespace creation,
BPF, and dozens of others, and is the classic breakout primitive. No
CUDA, cuDNN, or PyTorch path requires it. Device access comes through the device
plugin and CDI, not through capabilities or privileged mode. The correct minimal
grant is `resources: limits: nvidia.com/gpu: 1`. Pods with privileged true to
get the GPU are a finding: the device plugin path makes it unnecessary.

### Restrict device exposure

The toolkit honors the NVIDIA_VISIBLE_DEVICES env var by default. Any pod can set
NVIDIA_VISIBLE_DEVICES=all in its spec and get every GPU on the node, bypassing
the device plugin's allocation accounting entirely.

```toml
# /etc/nvidia-container-runtime/config.toml  (set via Operator ClusterPolicy)
accept-nvidia-visible-devices-envvar-when-unprivileged = false
accept-nvidia-visible-devices-as-volume-mounts = true
```

Force device selection through volume-mount CDI, which is admin-controlled, not
the env var, which is workload-controlled. This is the highest-leverage config
flip for multi-tenant clusters and it is off-by-default-insecure.

### seccomp: RuntimeDefault is the floor

RuntimeDefault already blocks roughly 44 dangerous syscalls (mount, ptrace, bpf,
kexec_load, init_module) while allowing the ioctl, mmap, read, and write that
CUDA needs. Enforce it cluster-wide. Do not run GPU pods Unconfined. You cannot
meaningfully filter ioctl by cmd argument with stock seccomp, since classic BPF
does not dereference the request struct, so the driver ioctl surface stays open
by necessity. That pushes the real isolation work to hardware partitioning.

### Admission control makes the above non-bypassable

Pod-spec securityContext is advisory unless an admission controller enforces it.

- Pod Security Admission restricted namespace label kills privileged, host
  namespaces, Unconfined seccomp, and added caps. Built in. Start here.
- Kyverno or OPA Gatekeeper for GPU-specific rules PSA cannot express: reject
  NVIDIA_VISIBLE_DEVICES=all, require MIG resource names, forbid hostPID,
  hostIPC, and hostNetwork on GPU pods, mandate runAsNonRoot.

```yaml
metadata:
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/enforce-version: latest
```

### Partition the hardware to stop memory leakage

Software policy does not scrub VRAM. To kill cross-container memory leakage you
need one of these.

| Lever | Isolation strength | Cost |
|---|---|---|
| MIG (A100/H100+) | Hardware-partitioned SM, L2, and VRAM, separate fault domains | Static partitions, capable GPUs only |
| One-pod-per-GPU | No concurrent tenants on a die, so no leftover-locals path | GPU under-utilization |
| Confidential Computing (H100 CC) | Encrypted VRAM, attested | Newest, perf overhead, complex |
| Avoid time-slicing and MPS for multi-tenant | These share VRAM with NO isolation | Throughput features, not security ones |

MIG is the only setting that gives a hardware memory boundary between tenants.
Time-slicing and MPS, which the Operator can also enable, deliberately share VRAM
for utilization and provide zero confidentiality between co-resident jobs. Know
which mode your ClusterPolicy is in. We enabled GPU sharing is often an
unintentional cross-tenant data-leak decision. If MIG is not available, the
defensible posture is one-tenant-per-GPU scheduling plus app-level buffer zeroing
(explicit cudaMemset before free) for sensitive tensors.

## Audit checklist

```
NODE / OPERATOR
[ ] GPU Operator + container-toolkit patched for CVE-2024-0132
    AND CVE-2025-23266/23267 (NVIDIAScape). Both are escapes.
[ ] driver-daemonset is the ONLY privileged GPU pod
[ ] config.toml: accept-nvidia-visible-devices-envvar-when-unprivileged = false
[ ] dcgm-exporter :9400 not reachable cross-namespace / unauth (NetworkPolicy)

WORKLOAD PODS  (every pod requesting nvidia.com/gpu)
[ ] privileged: false, capabilities drop ALL, no CAP_SYS_ADMIN
[ ] allowPrivilegeEscalation:false, runAsNonRoot:true, readOnlyRootFilesystem:true
[ ] seccompProfile.type != Unconfined
[ ] no hostPID / hostIPC / hostNetwork / hostPath mounts
[ ] NVIDIA_VISIBLE_DEVICES not set to all in any spec
[ ] GPU requested via resources.limits, not env var

ISOLATION
[ ] sharing mode known: MIG (good) vs time-slicing/MPS (no tenant isolation)
[ ] multi-tenant nodes use MIG or one-pod-per-GPU
[ ] admission controller (PSA restricted + Kyverno/OPA) ENFORCES the above
```

## The chain that matters

```
unprivileged pod
  -> set NVIDIA_VISIBLE_DEVICES=all          [BLOCK: envvar-when-unprivileged=false]
  -> co-resident on victim GPU via sharing   [BLOCK: MIG / one-pod-per-GPU]
  -> read leftover VRAM (model/PII)           [BLOCK: hardware partition / app zeroing]
  -> OR ioctl driver bug -> host ring0        [BLOCK: driver patch; reduce GPU grants]
  -> OR toolkit hook CVE -> host fs           [BLOCK: toolkit patch; seccomp does NOT help]
  -> node root -> pivot to other tenants pods [BLOCK: per-node tenancy, NetworkPolicy]
```

Defense in depth is literal here. No single control covers all five surfaces.
seccomp and capabilities handle the workload layer. Admission control makes them
stick. MIG handles the memory layer. Patching handles the kernel and
runtime-hook layers that pod-level controls structurally cannot reach.

Two things deserve top billing in any audit. The runtime-hook CVE class is the
blind spot: every pod-level control is bypassed by it, so toolkit patch currency
is a separate, higher-priority line item than securityContext work. And confirm
the sharing mode before anything else: if the ClusterPolicy is in time-slicing or
MPS on multi-tenant nodes, there is a standing cross-tenant memory-disclosure
exposure that no amount of capability-dropping addresses.
