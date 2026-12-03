#!/usr/bin/env python3
"""NCL-SPEC-CBSI-MZ01 :: Standalone 4-Channel Optical-Redox Wetware-CMOS Simulator.

Pure Python 3.10+ standard library (zero external dependencies).
Models MZ-01 dual-zone silicone/PTFE liner mechanics, 128-bit HMAC-SHA-512 + monotonic
nonce command authentication, cnidarian JelOp 420 nm CPG half-centers + 3 ms SPAD blanking,
509 nm Aequorin-GFP BRET proprioceptive return, and +20 mV PEDOT:PSS Methylene Blue
non-Faradaic redox throttling of 660 nm photosynthetic O2 supply.

Constitutional Governance:
  advisory_only = True | executed = False | clinical_action_authorized = False | wet_lab_validation_required = True
"""

from dataclasses import dataclass
import hashlib
import hmac
import random
import struct


@dataclass(frozen=True)
class LinerMechanics:
    k1_curvature_m: float = 11.76
    k2_curvature_m: float = 4.00
    t1_tension_nm: float = 180.0
    t2_tension_nm: float = 120.0
    mu_silicone: float = 0.61
    mu_ptfe: float = 0.04
    capillary_limit_pa: float = 4230.0

    def audit(self, peak_shear_pa: float = 980.0) -> dict:
        p_normal_pa = (self.k1_curvature_m * self.t1_tension_nm) + (
            self.k2_curvature_m * self.t2_tension_nm
        )
        max_stick_shear_pa = self.mu_silicone * p_normal_pa
        stick_locked = peak_shear_pa < max_stick_shear_pa
        ptfe_drag_pa = self.mu_ptfe * p_normal_pa
        return {
            "p_normal_pa": p_normal_pa,
            "p_normal_mmhg": p_normal_pa / 133.322,
            "ischemia_safe": p_normal_pa < self.capillary_limit_pa,
            "max_stick_shear_pa": max_stick_shear_pa,
            "stick_locked": stick_locked,
            "ptfe_relief_drag_pa": ptfe_drag_pa,
        }


class MedallionCryptoLink:
    def __init__(self, shared_secret: bytes) -> None:
        self._key = shared_secret
        self._last_nonce = 0

    def pack_frame(self, nonce: int, cmd_id: int, cadence_hz: float, corrupt: bool = False) -> bytes:
        payload = struct.pack(">IBf", nonce, cmd_id, cadence_hz)
        tag = hmac.new(self._key, payload, hashlib.sha512).digest()[:16]
        if corrupt:
            tag = bytes([tag[0] ^ 0xFF]) + tag[1:]
        return payload + tag

    def verify_and_unpack(self, frame: bytes) -> tuple[bool, int, float]:
        if len(frame) != 25:
            return False, 0, 0.0
        payload, rx_tag = frame[:9], frame[9:]
        expected_tag = hmac.new(self._key, payload, hashlib.sha512).digest()[:16]
        if not hmac.compare_digest(rx_tag, expected_tag):
            return False, 0, 0.0
        nonce, cmd_id, cadence_hz = struct.unpack(">IBf", payload)
        if nonce <= self._last_nonce:
            return False, 0, 0.0
        self._last_nonce = nonce
        return True, cmd_id, cadence_hz


def bret_509_counts_clamped(raw_counts: int) -> int:
    return max(0, min(12, raw_counts))


class WetwareCMOSBridge:
    def __init__(self, seed: int = 42) -> None:
        self.rng = random.Random(seed)
        self.u_f, self.v_f = 0.05, 0.0
        self.u_e, self.v_e = 0.45, 0.2
        self.limb_angle_deg = -15.0
        self.uled_420_timer_ms = 0.0
        self.spad_blank_timer_ms = 0.0
        self.pwm_660_duty = 0.20
        self.o2_um = 210.0
        self.nadh_um = 45.0
        self.lmb_um = 6.0

    def trigger_420nm_pulse(self, duration_ms: float = 2.0) -> None:
        self.uled_420_timer_ms = duration_ms
        self.spad_blank_timer_ms = duration_ms + 1.0

    def step_1ms(self) -> dict:
        dt = 0.001
        uled_420_on = self.uled_420_timer_ms > 0.0
        spad_blanked = self.spad_blank_timer_ms > 0.0
        if uled_420_on:
            self.uled_420_timer_ms = max(0.0, self.uled_420_timer_ms - 1.0)
        if spad_blanked:
            self.spad_blank_timer_ms = max(0.0, self.spad_blank_timer_ms - 1.0)

        i_jelop_f = 1.65 if uled_420_on else 0.0
        stochastic_photons = 1 if self.rng.random() < 0.015 else 0
        i_stoch = 0.04 * stochastic_photons

        stretch_drive = max(0.0, -14.0 - self.limb_angle_deg) * 0.8
        bret_509_emitted = int(stretch_drive * 3.0 + (1 if self.rng.random() < (stretch_drive % 1.0) else 0))
        spad_509_counts = 0 if spad_blanked else bret_509_counts_clamped(bret_509_emitted)
        i_proprio_f = 0.18 * spad_509_counts

        y_f = max(0.0, self.u_f)
        y_e = max(0.0, self.u_e)
        w_inhib, beta_adapt, tau_u, tau_v = 1.85, 1.30, 0.035, 0.220
        tonic_drive = 0.55 * min(1.0, self.o2_um / 150.0)

        du_f = (-self.u_f - w_inhib * y_e - beta_adapt * self.v_f + tonic_drive + i_jelop_f + i_proprio_f + i_stoch) / tau_u
        dv_f = (-self.v_f + y_f) / tau_v
        du_e = (-self.u_e - w_inhib * y_f - beta_adapt * self.v_e + tonic_drive + i_stoch) / tau_u
        dv_e = (-self.v_e + y_e) / tau_v

        self.u_f += du_f * dt
        self.v_f += dv_f * dt
        self.u_e += du_e * dt
        self.v_e += dv_e * dt

        angular_vel = 160.0 * (max(0.0, self.u_f) - max(0.0, self.u_e))
        self.limb_angle_deg = max(-20.0, min(25.0, self.limb_angle_deg + angular_vel * dt))

        neural_load = max(0.0, self.u_f) + max(0.0, self.u_e)
        o2_prod_rate = 95.0 * self.pwm_660_duty
        o2_cons_rate = 14.0 + 48.0 * neural_load
        self.o2_um = max(40.0, min(260.0, self.o2_um + (o2_prod_rate - o2_cons_rate) * dt))

        nadh_gen = 28.0 * neural_load
        nadh_ox = 0.42 * self.nadh_um * (self.o2_um / 210.0)
        self.nadh_um = max(10.0, min(180.0, self.nadh_um + (nadh_gen - nadh_ox) * dt))

        mb_total_um = 50.0
        mb_ox_um = max(0.0, mb_total_um - self.lmb_um)
        k_red = 0.018 * self.nadh_um * mb_ox_um
        k_pad_ox = 1.45 * self.lmb_um
        self.lmb_um = max(0.5, min(mb_total_um, self.lmb_um + (k_red - k_pad_ox) * dt))

        i_redox_pa = 18.4 * self.lmb_um
        error_pa = i_redox_pa - 115.0
        self.pwm_660_duty = max(0.08, min(0.95, 0.22 + 0.0045 * error_pa))

        return {
            "u_f": max(0.0, self.u_f),
            "u_e": max(0.0, self.u_e),
            "angle": self.limb_angle_deg,
            "uled_420": uled_420_on,
            "spad_blank": spad_blanked,
            "spad_509": spad_509_counts,
            "o2_um": self.o2_um,
            "i_redox_pa": i_redox_pa,
            "pwm_660": self.pwm_660_duty,
        }


def run_simulation() -> None:
    mech = LinerMechanics().audit()
    print("=" * 86)
    print(" [MZ-01 <-> CBSI-01] BIOMECHANICAL & CRYPTOGRAPHIC PRE-FLIGHT AUDIT (NON-CLINICAL)")
    print("=" * 86)
    print(
        f" Laplace Normal Pressure : {mech['p_normal_pa']:7.1f} Pa ({mech['p_normal_mmhg']:.1f} mmHg)"
        f"  | Capillary Safe (<32 mmHg): {mech['ischemia_safe']}"
    )
    print(
        f" Silicone Ring Stick Max : {mech['max_stick_shear_pa']:7.1f} Pa"
        f"             | Optical Axis Stick-Locked: {mech['stick_locked']}"
    )
    print(
        f" PTFE Relief Glide Drag  : {mech['ptfe_relief_drag_pa']:7.1f} Pa"
        f"             | Redox Window : +20 mV (Non-Faradaic)"
    )
    print("-" * 86)

    sim_vector = hashlib.sha256(b"NCL_SPEC_CBSI_MZ01_PUBLIC_TEST_VECTOR").digest()
    crypto = MedallionCryptoLink(shared_secret=sim_vector)
    bridge = WetwareCMOSBridge()

    print(" TIME  | EVENT / AUTH GATE       | FLEX  EXT | LIMB DEG | 509nm |  O2 uM | MB+ pA | 660nm")
    print("-" * 86)

    nonce = 1
    for t_ms in range(2001):
        event_note = ""
        if t_ms in (50, 600, 1150, 1700):
            frame = crypto.pack_frame(nonce=nonce, cmd_id=0x01, cadence_hz=1.8)
            nonce += 1
            ok, _, _ = crypto.verify_and_unpack(frame)
            if ok:
                bridge.trigger_420nm_pulse(duration_ms=2.0)
                event_note = "AUTH_OK -> 420nm PULSE"
        elif t_ms == 900:
            spoof = crypto.pack_frame(nonce=99, cmd_id=0x01, cadence_hz=4.0, corrupt=True)
            ok, _, _ = crypto.verify_and_unpack(spoof)
            event_note = "HMAC_FAIL -> DROPPED" if not ok else "SPOOF_LEAK"

        state = bridge.step_1ms()
        if t_ms % 100 == 0 or event_note:
            bar_pos = int((state["angle"] + 20.0) / 45.0 * 10)
            limb_bar = "." * bar_pos + "#" + "." * (10 - bar_pos)
            print(
                f" {t_ms:4d}ms | {event_note:<23} | "
                f"{state['u_f']:4.2f} {state['u_e']:4.2f} | "
                f"{state['angle']:+5.1f} {limb_bar} | "
                f"{state['spad_509']:5d} | "
                f"{state['o2_um']:6.1f} | "
                f"{state['i_redox_pa']:6.1f} | "
                f"{state['pwm_660']*100:4.1f}%"
            )
    print("=" * 86)


if __name__ == "__main__":
    run_simulation()
