# Ultra Media Raw Drop-In Manifest (`assets/raw/`)

Drop Nano Banana 3 `.png` renders or Google Flow (Veo 3.1 / Omni) 4K `.mp4` exports into this folder using the exact filenames below, then run:

```bash
/home/cowboy/security-tools/bin/python3 scripts/optimize_ultra_media.py --sync-papers-media
```

| Slot Filename | Target Aspect | Output WebP | Output Video Loop (`< 2.5 MB`, audio stripped) | Homepage Slot |
| :--- | :--- | :--- | :--- | :--- |
| `hero-ring.png` / `hero-ring.mp4` | `1:1` | `hero-ring.webp` (`1200x1200`) | `hero-ring.webm` + `hero-ring.mp4` (`720x720`) | Operational Metacognition hero ambient ring |
| `sys-ablation.png` / `sys-ablation.mp4` | `4:5` | `sys-ablation.webp` (`1200x1500`) | `sys-ablation.webm` + `sys-ablation.mp4` (`720x900`) | Latest systems card 1 (`ABLATION`) |
| `sys-zoe.png` / `sys-zoe.mp4` | `4:5` | `sys-zoe.webp` (`1200x1500`) | `sys-zoe.webm` + `sys-zoe.mp4` (`720x900`) | Latest systems card 2 (`Zoe`) |
| `sys-gemos.png` / `sys-gemos.mp4` | `4:5` | `sys-gemos.webp` (`1200x1500`) | `sys-gemos.webm` + `sys-gemos.mp4` (`720x900`) | Latest systems card 3 (`GEM OS`) |
| `sys-kevlar.png` / `sys-kevlar.mp4` | `4:5` | `sys-kevlar.webp` (`1200x1500`) | `sys-kevlar.webm` + `sys-kevlar.mp4` (`720x900`) | Latest systems card 4 (`Kevlar & CEROTTO`) |
| `res-collapse.png` / `res-collapse.mp4` | `1:1` | `res-collapse.webp` (`1200x1200`) | `res-collapse.webm` + `res-collapse.mp4` (`720x720`) | Latest research card 1 (Multi-LLM semantic collapse) |
| `res-volume.png` / `res-volume.mp4` | `1:1` | `res-volume.webp` (`1200x1200`) | `res-volume.webm` + `res-volume.mp4` (`720x720`) | Latest research card 2 (Pre-selection geometry) |
| `res-entropy.png` / `res-entropy.mp4` | `1:1` | `res-entropy.webp` (`1200x1200`) | `res-entropy.webm` + `res-entropy.mp4` (`720x720`) | Latest research card 3 (Neural scaling & entropy) |
