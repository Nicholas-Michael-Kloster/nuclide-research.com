(function () {
  "use strict";

  var PRESETS = {
    ecbPos: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    ecbNeg: "0b30557a9fc4e90e33587da2c7ec11365b80a5caef14395e83a8cdf2173c6186abd0f51a3f6489aed3f81d42678cb1d6",
    ctrPos: {
      ct1: "577d28f99c51113ff8a54011cbfcbf7d67bcf1c7742fdeeb",
      ct2: "536e30e888560028f0a54c1acbe7ae6d19ca88a46625d1eb",
      pt1: "PAY_GATEWAY_HDR_0001_OK!"
    },
    ctrNeg: {
      ct1: "034a91d81f66adf43b82c910579ee52c73ba01488fd61d64",
      ct2: "1384f566d748b92a9b0c7dee5fd041b223940576e758c93a",
      pt1: "PAY_GATEWAY_HDR_0001_OK!"
    },
    lcgPos: {
      outputs: "42, 1250496027, 1116302264, 1000676753, 1668674806, 908095735",
      modulus: ""
    },
    lcgNeg: {
      outputs: "1849201411, 391042187, 2094817253, 84729103, 1492817304, 639104822",
      modulus: ""
    },
    cnsaLegacy: [
      'DEMO_AES_KEY_HEX = "00112233445566778899aabbccddeeff"',
      'STATIC_IV_BYTES = b"0000000000000000"',
      'CIPHER_MODE = "MODE_ECB"',
      'LEGACY_TRANSPORT = "TLSv1.0"',
      'RSA_KEY_SIZE = 1024',
      'digest_a = hashlib.md5(payload).hexdigest()',
      'digest_b = hashlib.sha1(payload).hexdigest()',
      'session_id = int(random.random() * 1000000000)'
    ].join("\n"),
    cnsaClean: [
      'KEM_SUITE = "ML-KEM-1024"',
      'SIG_SUITE = "ML-DSA-87"',
      'CIPHER_SUITE = "AES-256-GCM"',
      'DIGEST_SUITE = "SHA-384"',
      'SPONGE_DIGEST = "SHA3-512"',
      'XOF_SUITE = "SHAKE256"',
      'MAC_SUITE = "KMAC256"',
      'TREE_HASH = "BLAKE3"',
      'nonce = secrets.token_bytes(12)',
      'digest = hashlib.sha384(payload).hexdigest()'
    ].join("\n"),
    sha512DemoSecret: "nuclide-demo-key",
    sha512OrigMsg: "role=user&tier=free",
    sha512KeyLen: "16",
    sha512Append: "&role=admin&verified=1"
  };

  /* Grounded directly in verified offline observatory benchmark runs */
  var DIFFUSION_CURVES = {
    sha512_rounds: {
      label: "SHA-512 (1..80 Rounds FIPS 180-4 Observatory)",
      cliffRound: 20,
      experimental: false,
      note: "Grounded in sha512-observatory-report.json (seed=20260512, 64 trials/round). Reduced-round collapse at r=1..16 crosses into ABSTAIN_INSUFFICIENT_EVIDENCE at r=20; full 80-round SHA-512 has zero known practical collision/preimage breaks (full80_break_claimed=False).",
      points: [
        { rounds: 1, z_score: 46063.5199, m2_unbiased: 0.996097, estimated_s_min: 2, sac_mean: 0.00061, action: "DECIDE_SIGNAL" },
        { rounds: 2, z_score: 45028.7463, m2_unbiased: 0.973809, estimated_s_min: 2, sac_mean: 0.003357, action: "DECIDE_SIGNAL" },
        { rounds: 4, z_score: 38985.0098, m2_unbiased: 0.843629, estimated_s_min: 2, sac_mean: 0.029846, action: "DECIDE_SIGNAL" },
        { rounds: 8, z_score: 21534.1629, m2_unbiased: 0.467744, estimated_s_min: 2, sac_mean: 0.142822, action: "DECIDE_SIGNAL" },
        { rounds: 12, z_score: 8558.2266, m2_unbiased: 0.188247, estimated_s_min: 4, sac_mean: 0.273346, action: "DECIDE_SIGNAL" },
        { rounds: 16, z_score: 1524.7998, m2_unbiased: 0.03675, estimated_s_min: 16, sac_mean: 0.39566, action: "DECIDE_SIGNAL" },
        { rounds: 20, z_score: 2.6793, m2_unbiased: 0.003964, estimated_s_min: 1801, sac_mean: 0.495178, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 24, z_score: -0.7805, m2_unbiased: 0.003889, estimated_s_min: 2394, sac_mean: 0.499847, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 40, z_score: 0.7972, m2_unbiased: 0.003923, estimated_s_min: 2082, sac_mean: 0.50296, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 60, z_score: -0.2214, m2_unbiased: 0.003901, estimated_s_min: 2273, sac_mean: 0.499512, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 80, z_score: 1.3507, m2_unbiased: 0.003935, estimated_s_min: 1991, sac_mean: 0.499634, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    kloster_sponge_tree_512: {
      label: "KLOSTER-SPONGE-TREE-512 (Experimental 1..12 Rounds)",
      cliffRound: 4,
      experimental: true,
      note: "experimental_only=True | production_ready=False | independent_peer_review=False | unbreakable_claim=False (Experimental 1024-bit ARX+Chi sponge + 4-ary Merkle tree from nextgen-crypto-bench-report.json; NOT for production use).",
      points: [
        { rounds: 1, z_score: 29649.2346, m2_unbiased: 0.855452, estimated_s_min: 2, sac_mean: 0.019043, action: "DECIDE_SIGNAL" },
        { rounds: 2, z_score: 9997.688, m2_unbiased: 0.291047, estimated_s_min: 3, sac_mean: 0.13562, action: "DECIDE_SIGNAL" },
        { rounds: 3, z_score: 39.8075, m2_unbiased: 0.00505, estimated_s_min: 335, sac_mean: 0.44279, action: "DECIDE_SIGNAL" },
        { rounds: 4, z_score: 0.406, m2_unbiased: 0.003918, estimated_s_min: 1583, sac_mean: 0.501261, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 8, z_score: 1.8675, m2_unbiased: 0.00396, estimated_s_min: 1407, sac_mean: 0.497803, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 12, z_score: -0.7381, m2_unbiased: 0.003885, estimated_s_min: 1754, sac_mean: 0.499959, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    nuclide_arx_spn_128: {
      label: "NUCLIDE-ARX-SPN-128 (Experimental Testbed)",
      cliffRound: 8,
      experimental: true,
      note: "experimental_only=True | production_ready=False | independent_peer_review=False | unbreakable_claim=False (Research testbed only, never deploy in production).",
      points: [
        { rounds: 1, z_score: 11556.9408, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 2, z_score: 11556.9408, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 3, z_score: 2433.6184, m2_unbiased: 0.21366, estimated_s_min: 3, action: "DECIDE_SIGNAL" },
        { rounds: 4, z_score: 803.468, m2_unbiased: 0.073157, estimated_s_min: 7, action: "DECIDE_SIGNAL" },
        { rounds: 8, z_score: 0.7974, m2_unbiased: 0.003975, estimated_s_min: 382, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 12, z_score: -0.288, m2_unbiased: 0.003881, estimated_s_min: 420, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 16, z_score: 0.8639, m2_unbiased: 0.003981, estimated_s_min: 380, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    aes128_square: {
      label: "AES-128 (Square Distinguisher)",
      cliffRound: 5,
      experimental: false,
      note: "Standard AES-128 square attack curve from unified-observatory-report.json (cliff at round 5).",
      points: [
        { rounds: 3, z_score: 716.9937, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 4, z_score: 716.9937, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 5, z_score: -0.6695, m2_unbiased: 0.002976, estimated_s_min: 30, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 6, z_score: -0.3124, m2_unbiased: 0.003472, estimated_s_min: 29, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 8, z_score: 0.4017, m2_unbiased: 0.004464, estimated_s_min: 28, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 10, z_score: -0.6695, m2_unbiased: 0.002976, estimated_s_min: 30, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    chacha20_arx: {
      label: "ChaCha20 (ARX Stream)",
      cliffRound: 3,
      experimental: false,
      note: "ChaCha20 reduced-round vs full-round curve from unified-observatory-report.json (cliff at round 3).",
      points: [
        { rounds: 1, z_score: 11556.9408, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 2, z_score: 764.4376, m2_unbiased: 0.069793, estimated_s_min: 7, action: "DECIDE_SIGNAL" },
        { rounds: 3, z_score: 0.4873, m2_unbiased: 0.003948, estimated_s_min: 510, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 4, z_score: 0.3101, m2_unbiased: 0.003933, estimated_s_min: 518, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 8, z_score: 1.019, m2_unbiased: 0.003994, estimated_s_min: 488, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 20, z_score: 0.0665, m2_unbiased: 0.003912, estimated_s_min: 529, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    salsa20_arx: {
      label: "Salsa20 (ARX Stream)",
      cliffRound: 4,
      experimental: false,
      note: "Salsa20 reduced-round vs full-round curve from unified-observatory-report.json (cliff at round 4).",
      points: [
        { rounds: 1, z_score: 11556.9408, m2_unbiased: 1.0, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 2, z_score: 11331.5746, m2_unbiased: 0.980576, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 3, z_score: 8433.7779, m2_unbiased: 0.730814, estimated_s_min: 2, action: "DECIDE_SIGNAL" },
        { rounds: 4, z_score: 0.3323, m2_unbiased: 0.003935, estimated_s_min: 517, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 8, z_score: 0.731, m2_unbiased: 0.003969, estimated_s_min: 500, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" },
        { rounds: 20, z_score: -0.5538, m2_unbiased: 0.003859, estimated_s_min: 559, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    },
    speck_endpoints: {
      label: "SPECK (Verified Endpoints Only)",
      cliffRound: 22,
      experimental: false,
      note: "Verified offline observatory endpoints (speck_4rd_weak vs speck_22rd_full_ctrl). Intermediate rounds are not interpolated or fabricated.",
      points: [
        { rounds: 4, z_score: 9.6849, m2_unbiased: null, calibrated_score: 0.088085, estimated_s_min: 16, action: "DECIDE_SIGNAL" },
        { rounds: 22, z_score: 1.5445, m2_unbiased: null, calibrated_score: 0.017188, estimated_s_min: 4096, action: "ABSTAIN_INSUFFICIENT_EVIDENCE" }
      ]
    }
  };

  var NEXTGEN_BENCH_ROWS = [
    {
      primitive: "SHA-512",
      backend: "stdlib_openssl_c",
      sizeBytes: "64",
      lenExtProof: "No (raw H(K||M) vulnerable)",
      cnsa2Status: "LEGACY_OR_PAIR_WITH_HMAC",
      quantumSec: "170.7b BHT / 256b Grover",
      perfMetric: "276.924 MB/s @ 64K (225.694 us) | 665,852.11 op/s @ 64B (1.502 us) | 14.727 us @ 4K",
      experimental: false,
      flagsNote: "production_ready=True; pair with HMAC or migrate to SHA-384"
    },
    {
      primitive: "SHA-384",
      backend: "stdlib_openssl_c",
      sizeBytes: "48",
      lenExtProof: "Yes (128-bit truncation)",
      cnsa2Status: "APPROVED_CNSA2_STANDARD",
      quantumSec: "128.0b BHT / 192b Grover",
      perfMetric: "444.24 MB/s @ 64K (140.69 us) | 461,869.23 op/s @ 64B (2.165 us) | 16.213 us @ 4K",
      experimental: false,
      flagsNote: "production_ready=True; mandatory CNSA 2.0 classical hash"
    },
    {
      primitive: "SHA3-512",
      backend: "stdlib_openssl_c",
      sizeBytes: "64",
      lenExtProof: "Yes (Keccak c=1024 sponge)",
      cnsa2Status: "APPROVED_NIST_FIPS202",
      quantumSec: "170.7b BHT / 256b Grover",
      perfMetric: "157.119 MB/s @ 64K (397.787 us) | 925,103.61 op/s @ 64B (1.081 us) | 29.362 us @ 4K",
      experimental: false,
      flagsNote: "production_ready=True; natively immune to length extension"
    },
    {
      primitive: "SHAKE256",
      backend: "stdlib_openssl_c",
      sizeBytes: "64 (XOF)",
      lenExtProof: "Yes (Keccak sponge XOF)",
      cnsa2Status: "APPROVED_NIST_FIPS202_CNSA2_PQC_HASH",
      quantumSec: "170.7b BHT / 256b Grover",
      perfMetric: "281.088 MB/s @ 64K (222.35 us) | 941,655.05 op/s @ 64B (1.062 us) | 16.34 us @ 4K",
      experimental: false,
      flagsNote: "production_ready=True; core XOF inside ML-KEM & ML-DSA"
    },
    {
      primitive: "KMAC256",
      backend: "pycryptodome_c",
      sizeBytes: "32 (tag)",
      lenExtProof: "Yes (SP 800-185 cSHAKE256)",
      cnsa2Status: "APPROVED_NIST_SP800_185",
      quantumSec: "128b Grover key/forgery",
      perfMetric: "214.132 MB/s @ 64K (291.876 us) | 55,042.32 op/s @ 64B (18.168 us) | 33.072 us @ 4K",
      experimental: false,
      flagsNote: "production_ready=True; keyed PRF/MAC immune to length extension"
    },
    {
      primitive: "BLAKE3",
      backend: "pure_python_reference",
      sizeBytes: "32",
      lenExtProof: "Yes (Merkle ROOT domain tag)",
      cnsa2Status: "MODERN_HIGH_SPEED_NON_CNSA2",
      quantumSec: "85.3b BHT / 128b Grover",
      perfMetric: "0.834 MB/s @ 64K (74,968.147 us) | 16,185.33 op/s @ 64B (61.784 us) | 4,141.555 us @ 4K",
      experimental: false,
      flagsNote: "6/6 official vectors OK (C/SIMD native reaches multi-GB/s)"
    },
    {
      primitive: "ML-KEM-1024",
      backend: "repo_pqc_lab_model",
      sizeBytes: "1568 ct / 1568 pk",
      lenExtProof: "N/A (FIPS 203 KEM)",
      cnsa2Status: "APPROVED_CNSA2_REQUIRED_2030",
      quantumSec: "271.62b BKZ PQ (Cat 5)",
      perfMetric: "41.79 op/s (23,931.39 us lab_model_run)",
      experimental: false,
      flagsNote: "FIPS 203 Cat 5 BKZ bounds (offline n=16 lab model, not liboqs)"
    },
    {
      primitive: "ML-DSA-87",
      backend: "repo_pqc_lab_model",
      sizeBytes: "4627 sig / 2592 pk",
      lenExtProof: "N/A (FIPS 204 Signature)",
      cnsa2Status: "APPROVED_CNSA2_REQUIRED_2030",
      quantumSec: "391.14b BKZ PQ (Cat 5)",
      perfMetric: "0.27 op/s (3,690,178.17 us lab_model_run)",
      experimental: false,
      flagsNote: "FIPS 204 Cat 5 BKZ bounds (offline n=16 lab model, not liboqs)"
    },
    {
      primitive: "LMS/XMSS",
      backend: "repo_pqc_lab_model",
      sizeBytes: "1772 LMS / 2820 XMSS",
      lenExtProof: "Yes (SP 800-208 stateful tree)",
      cnsa2Status: "APPROVED_CNSA2_SOFTWARE_FIRMWARE",
      quantumSec: "85.3b BHT / 128b 2nd-preimage",
      perfMetric: "206.35 op/s (4,846.18 us lab_model_run)",
      experimental: false,
      flagsNote: "SP 800-208 H=20 sizes (56B LMS pk / 68B XMSS pk)"
    },
    {
      primitive: "KLOSTER-SPONGE-TREE-512",
      backend: "pure_python_reference",
      sizeBytes: "64",
      lenExtProof: "Yes (4-ary 0x04 root tag)",
      cnsa2Status: "EXPERIMENTAL_NOT_FOR_PRODUCTION",
      quantumSec: "unverified_experimental",
      perfMetric: "0.317 MB/s @ 64K (197,434.691 us) | 1,443.42 op/s @ 64B (692.798 us) | 12,777.66 us @ 4K",
      experimental: true,
      flagsNote: "experimental_only=True, production_ready=False, unbreakable_claim=False, independent_peer_review=False"
    }
  ];

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function coincidenceM2Unbiased(counts) {
    var total = 0;
    var i;
    for (i = 0; i < counts.length; i += 1) {
      total += counts[i];
    }
    if (total < 2) {
      return 0.0;
    }
    var sumPairs = 0;
    for (i = 0; i < counts.length; i += 1) {
      sumPairs += counts[i] * (counts[i] - 1);
    }
    return sumPairs / (total * (total - 1));
  }

  function coincidenceZScore(counts) {
    var total = 0;
    var i;
    for (i = 0; i < counts.length; i += 1) {
      total += counts[i];
    }
    var bins = counts.length;
    if (total < 2 || bins < 2) {
      return 0.0;
    }
    var m2 = coincidenceM2Unbiased(counts);
    var excess = bins * m2 - 1.0;
    var sigma = Math.sqrt((2.0 * (bins - 1)) / (total * (total - 1)));
    if (sigma === 0.0) {
      return 0.0;
    }
    return excess / sigma;
  }

  function byteHistogram(bytes) {
    var counts = new Array(256);
    var i;
    for (i = 0; i < 256; i += 1) {
      counts[i] = 0;
    }
    for (i = 0; i < bytes.length; i += 1) {
      counts[bytes[i]] += 1;
    }
    return counts;
  }

  function parseHexToBytes(raw) {
    var cleaned = (raw || "").replace(/\s+/g, "");
    if (cleaned.slice(0, 2).toLowerCase() === "0x") {
      cleaned = cleaned.slice(2);
    }
    if (!cleaned || cleaned.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(cleaned)) {
      return null;
    }
    var out = [];
    for (var i = 0; i < cleaned.length; i += 2) {
      out.push(parseInt(cleaned.slice(i, i + 2), 16));
    }
    return out;
  }

  function bytesToHex(bytes) {
    return bytes.map(function (b) {
      var s = b.toString(16);
      return s.length < 2 ? "0" + s : s;
    }).join("");
  }

  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i += 1) {
      out.push(str.charCodeAt(i) & 0xff);
    }
    return out;
  }

  function bytesToSafeText(bytes) {
    if (typeof TextDecoder !== "undefined") {
      try {
        return new TextDecoder("utf-8", { fatal: false }).decode(new Uint8Array(bytes));
      } catch (_e) {
        // fallback below
      }
    }
    return bytes.map(function (b) {
      return (b >= 32 && b <= 126) ? String.fromCharCode(b) : ".";
    }).join("");
  }

  function setVerdictBadge(elm, status) {
    if (!elm) {
      return;
    }
    elm.textContent = status;
    elm.classList.remove("is-abstain", "is-refused");
    if (status === "ABSTAIN_INSUFFICIENT_EVIDENCE") {
      elm.classList.add("is-abstain");
    } else if (status === "REFUSED_IMPOSSIBLE") {
      elm.classList.add("is-refused");
    }
  }

  /* LAB 1: ECB */
  function runEcbLab() {
    var raw = document.getElementById("ecbHexInput").value;
    var bytes = parseHexToBytes(raw);
    var badge = document.getElementById("ecbStatusBadge");
    var metrics = document.getElementById("ecbMetrics");
    var summary = document.getElementById("ecbSummary");
    var grid = document.getElementById("ecbBlockGrid");
    grid.textContent = "";

    if (!bytes) {
      setVerdictBadge(badge, "REFUSED_IMPOSSIBLE");
      metrics.textContent = "Invalid hex input";
      summary.textContent = "Input must be non-empty even-length hexadecimal bytes. recovered = null.";
      return;
    }

    var hist = byteHistogram(bytes);
    var m2 = coincidenceM2Unbiased(hist);
    var zk = coincidenceZScore(hist);
    var blockSize = 16;

    if (bytes.length < 2 * blockSize || bytes.length % blockSize !== 0) {
      setVerdictBadge(badge, "ABSTAIN_INSUFFICIENT_EVIDENCE");
      metrics.textContent = "z_score=" + zk.toFixed(4) + " | m2=" + m2.toFixed(6);
      summary.textContent = "Abstaining: ciphertext length (" + bytes.length + " bytes) must be >= 32 and a multiple of 16 bytes. recovered = null.";
      return;
    }

    var blocks = [];
    var counts = {};
    for (var i = 0; i < bytes.length; i += blockSize) {
      var blkHex = bytesToHex(bytes.slice(i, i + blockSize));
      blocks.push(blkHex);
      counts[blkHex] = (counts[blkHex] || 0) + 1;
    }

    var collisionPairs = 0;
    var uniqueBlocks = 0;
    Object.keys(counts).forEach(function (k) {
      uniqueBlocks += 1;
      var c = counts[k];
      if (c > 1) {
        collisionPairs += (c * (c - 1)) / 2;
      }
    });

    var palette = ["#F43F5E", "#F8CC30", "#18B8BF", "#E879F9", "#76EEA5"];
    var colorMap = {};
    var colorIdx = 0;
    var frag = document.createDocumentFragment();
    blocks.forEach(function (blkHex, idx) {
      var cnt = counts[blkHex];
      var cell = el("div", { className: "ecb-block-cell" + (cnt > 1 ? " is-repeated" : "") });
      if (cnt > 1) {
        if (!colorMap[blkHex]) {
          colorMap[blkHex] = palette[colorIdx % palette.length];
          colorIdx += 1;
        }
        cell.style.borderColor = colorMap[blkHex];
      }
      var top = el("div", { className: "ecb-block-top" });
      top.appendChild(el("span", null, "BLK #" + idx));
      top.appendChild(el("span", null, cnt > 1 ? ("COLLISION x" + cnt) : "UNIQUE"));
      cell.appendChild(top);
      cell.appendChild(el("div", { className: "ecb-block-hex" }, blkHex));
      frag.appendChild(cell);
    });
    grid.appendChild(frag);

    if (collisionPairs >= 1) {
      setVerdictBadge(badge, "DECIDE_SIGNAL");
      metrics.textContent = "pairs=" + collisionPairs + " | z_score=" + zk.toFixed(4) + " | m2=" + m2.toFixed(6);
      summary.textContent = "Detected " + collisionPairs + " identical 16-byte block collision pair(s) across " + blocks.length + " blocks (" + uniqueBlocks + " unique).";
    } else {
      setVerdictBadge(badge, "ABSTAIN_INSUFFICIENT_EVIDENCE");
      metrics.textContent = "pairs=0 | z_score=" + zk.toFixed(4) + " | m2=" + m2.toFixed(6);
      summary.textContent = "Abstaining: " + blocks.length + " unique 16-byte blocks with 0 collision pairs. recovered = null.";
    }
  }

  /* LAB 2: CTR */
  function runCtrLab() {
    var ct1 = parseHexToBytes(document.getElementById("ctrCt1Input").value);
    var ct2 = parseHexToBytes(document.getElementById("ctrCt2Input").value);
    var pt1 = utf8ToBytes(document.getElementById("ctrPt1Input").value || "");

    var badge = document.getElementById("ctrStatusBadge");
    var metrics = document.getElementById("ctrMetrics");
    var summary = document.getElementById("ctrSummary");
    var outText = document.getElementById("ctrPt2Text");
    var outHex = document.getElementById("ctrPt2Hex");
    var outKs = document.getElementById("ctrKeystreamHex");

    function clearRecovered() {
      outText.textContent = "null (abstained / refused)";
      outHex.textContent = "null";
      outKs.textContent = "null";
    }

    if (!ct1 || !ct2 || !pt1.length || ct1.length !== ct2.length || pt1.length > ct1.length) {
      setVerdictBadge(badge, "REFUSED_IMPOSSIBLE");
      metrics.textContent = "Input length mismatch";
      summary.textContent = "Refused: CT1 and CT2 must be valid equal-length hex strings with non-empty PT1 <= len(CT1). recovered = null.";
      clearRecovered();
      return;
    }

    var ct1Hex = bytesToHex(ct1);
    var ct2Hex = bytesToHex(ct2);
    if (ct1.length < 16 || pt1.length < 16 || ct1Hex === ct2Hex) {
      setVerdictBadge(badge, "ABSTAIN_INSUFFICIENT_EVIDENCE");
      metrics.textContent = "len=" + pt1.length;
      summary.textContent = "Abstaining: require >= 16 bytes and distinct ciphertexts to avoid false-positive bluffing. recovered = null.";
      clearRecovered();
      return;
    }

    var n = pt1.length;
    var diff = [];
    var pt2Cand = [];
    var keystream = [];
    for (var i = 0; i < n; i += 1) {
      var d = ct1[i] ^ ct2[i];
      diff.push(d);
      pt2Cand.push(d ^ pt1[i]);
      keystream.push(ct1[i] ^ pt1[i]);
    }

    var zDiff = coincidenceZScore(byteHistogram(diff));
    var pt2Hist = byteHistogram(pt2Cand);
    var zPt2 = coincidenceZScore(pt2Hist);
    var m2Pt2 = coincidenceM2Unbiased(pt2Hist);

    var asciiCount = 0;
    var zeroCount = 0;
    for (i = 0; i < n; i += 1) {
      var b = pt2Cand[i];
      if ((b >= 0x20 && b <= 0x7e) || b === 9 || b === 10 || b === 13) {
        asciiCount += 1;
      }
      if (diff[i] === 0) {
        zeroCount += 1;
      }
    }

    var asciiRatio = asciiCount / n;
    var asciiConcZ = coincidenceZScore([asciiCount, n - asciiCount]);
    var zeroDiffRatio = zeroCount / n;

    var signal = (asciiConcZ >= 5.0 && asciiRatio >= 0.85) ||
      ((zDiff >= 5.0 || zPt2 >= 5.0) &&
        (asciiRatio >= 0.85 || zPt2 >= 8.0 || zDiff >= 8.0 || zeroDiffRatio >= 0.15));

    if (signal) {
      var zBest = Math.max(zDiff, zPt2, asciiConcZ);
      setVerdictBadge(badge, "DECIDE_SIGNAL");
      metrics.textContent = "z_best=" + zBest.toFixed(4) + " | ascii_ratio=" + asciiRatio.toFixed(3) + " | m2=" + m2Pt2.toFixed(6);
      summary.textContent = "CTR nonce reuse confirmed: ascii_z=" + asciiConcZ.toFixed(2) + ", z_diff=" + zDiff.toFixed(2) + ", z_pt2=" + zPt2.toFixed(2) + ".";
      outText.textContent = bytesToSafeText(pt2Cand);
      outHex.textContent = bytesToHex(pt2Cand);
      outKs.textContent = bytesToHex(keystream);
    } else {
      setVerdictBadge(badge, "ABSTAIN_INSUFFICIENT_EVIDENCE");
      metrics.textContent = "z=" + Math.max(zDiff, zPt2).toFixed(4) + " | ascii_ratio=" + asciiRatio.toFixed(3);
      summary.textContent = "Abstaining: candidate PT2 lacks non-uniform plaintext structure (ascii_z=" + asciiConcZ.toFixed(2) + ", z_diff=" + zDiff.toFixed(2) + "). recovered = null.";
      clearRecovered();
    }
  }

  /* LAB 3: LCG (BigInt modular arithmetic) */
  function absBig(x) {
    return x < 0n ? -x : x;
  }

  function gcdBig(a, b) {
    var x = absBig(a);
    var y = absBig(b);
    while (y !== 0n) {
      var t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function modNorm(a, m) {
    return ((a % m) + m) % m;
  }

  function modInvBig(a, m) {
    var a0 = modNorm(a, m);
    var oldR = a0;
    var r = m;
    var oldS = 1n;
    var s = 0n;
    while (r !== 0n) {
      var q = oldR / r;
      var tmpR = r;
      r = oldR - q * r;
      oldR = tmpR;
      var tmpS = s;
      s = oldS - q * s;
      oldS = tmpS;
    }
    if (oldR !== 1n) {
      return null;
    }
    return modNorm(oldS, m);
  }

  function verifyLcgSequence(outputs, a, c, m) {
    for (var k = 0; k < outputs.length - 1; k += 1) {
      if (modNorm(a * outputs[k] + c, m) !== outputs[k + 1]) {
        return false;
      }
    }
    return true;
  }

  function solveLcgForModulus(outputs, diffs, m) {
    for (var i = 0; i < outputs.length - 2; i += 1) {
      var di = modNorm(diffs[i], m);
      var di1 = modNorm(diffs[i + 1], m);
      if (di === 0n) {
        continue;
      }
      var g = gcdBig(di, m);
      if (g === 1n) {
        var inv = modInvBig(di, m);
        if (inv === null) {
          continue;
        }
        var a = modNorm(di1 * inv, m);
        var c = modNorm(outputs[1] - a * outputs[0], m);
        if (verifyLcgSequence(outputs, a, c, m)) {
          return { a: a, c: c, g: g };
        }
      } else if (g > 1n && g <= 256n && (di1 % g === 0n)) {
        var mSub = m / g;
        var invSub = modInvBig(di / g, mSub);
        if (invSub === null) {
          continue;
        }
        var a0 = modNorm((di1 / g) * invSub, mSub);
        for (var kCand = 0n; kCand < g; kCand += 1n) {
          var aCand = modNorm(a0 + kCand * mSub, m);
          var cCand = modNorm(outputs[1] - aCand * outputs[0], m);
          if (verifyLcgSequence(outputs, aCand, cCand, m)) {
            return { a: aCand, c: cCand, g: g };
          }
        }
      }
    }
    return null;
  }

  function runLcgLab() {
    var rawOuts = document.getElementById("lcgOutputsInput").value || "";
    var rawMod = (document.getElementById("lcgModulusInput").value || "").trim();
    var badge = document.getElementById("lcgStatusBadge");
    var metrics = document.getElementById("lcgMetrics");
    var summary = document.getElementById("lcgSummary");
    var outM = document.getElementById("lcgOutM");
    var outA = document.getElementById("lcgOutA");
    var outC = document.getElementById("lcgOutC");
    var outNext = document.getElementById("lcgOutNext");

    function clearLcg(msg, status) {
      setVerdictBadge(badge, status || "ABSTAIN_INSUFFICIENT_EVIDENCE");
      metrics.textContent = "recovered = null";
      summary.textContent = msg;
      outM.textContent = "null";
      outA.textContent = "null";
      outC.textContent = "null";
      outNext.textContent = "null";
    }

    var parts = rawOuts.split(",").map(function (p) { return p.trim(); }).filter(Boolean);
    if (parts.length < 5) {
      clearLcg("Abstaining: require at least 5 non-negative integer outputs.");
      return;
    }

    var outputs = [];
    var distinct = {};
    var maxOut = 0n;
    try {
      for (var i = 0; i < parts.length; i += 1) {
        if (!/^\d+$/.test(parts[i])) {
          throw new Error("Non-integer output");
        }
        var val = BigInt(parts[i]);
        outputs.push(val);
        distinct[val.toString()] = true;
        if (val > maxOut) {
          maxOut = val;
        }
      }
    } catch (_err) {
      clearLcg("Refused: outputs must be non-negative decimal integers.", "REFUSED_IMPOSSIBLE");
      return;
    }

    if (Object.keys(distinct).length < 2) {
      clearLcg("Abstaining: need at least 2 distinct output values.");
      return;
    }

    var diffs = [];
    for (i = 0; i < outputs.length - 1; i += 1) {
      diffs.push(outputs[i + 1] - outputs[i]);
    }
    var nonzeroT = [];
    for (i = 1; i < diffs.length - 1; i += 1) {
      var t = diffs[i + 1] * diffs[i - 1] - diffs[i] * diffs[i];
      if (t !== 0n) {
        nonzeroT.push(absBig(t));
      }
    }

    var candidateModuli = [];
    if (!rawMod) {
      if (nonzeroT.length < 2) {
        clearLcg("Abstaining: fewer than 2 non-zero second-order LCG determinants.");
        return;
      }
      var gAll = nonzeroT[0];
      for (i = 1; i < nonzeroT.length; i += 1) {
        gAll = gcdBig(gAll, nonzeroT[i]);
      }
      if (gAll <= maxOut || gAll < 3n) {
        clearLcg("Abstaining: recovered GCD modulus (" + gAll.toString() + ") is invalid for observed outputs (CSPRNG / non-LCG).");
        return;
      }
      for (var kDiv = 1n; kDiv <= 256n; kDiv += 1n) {
        if (gAll % kDiv === 0n) {
          var mCand = gAll / kDiv;
          if (mCand > maxOut && mCand >= 3n) {
            candidateModuli.push(mCand);
          }
        }
      }
    } else {
      if (!/^\d+$/.test(rawMod)) {
        clearLcg("Refused: modulus must be a positive decimal integer.", "REFUSED_IMPOSSIBLE");
        return;
      }
      var modVal = BigInt(rawMod);
      if (modVal <= maxOut || modVal < 3n) {
        clearLcg("Abstaining: supplied modulus is invalid for observed outputs.");
        return;
      }
      candidateModuli.push(modVal);
    }

    for (i = 0; i < candidateModuli.length; i += 1) {
      var m = candidateModuli[i];
      var solved = solveLcgForModulus(outputs, diffs, m);
      if (solved !== null) {
        var nextOut = modNorm(solved.a * outputs[outputs.length - 1] + solved.c, m);
        setVerdictBadge(badge, "DECIDE_SIGNAL");
        metrics.textContent = "outputs=" + outputs.length + " | g=" + solved.g.toString() + " | BigInt verified";
        summary.textContent = "Exact LCG recurrence recovered and verified across all " + outputs.length + " outputs.";
        outM.textContent = m.toString();
        outA.textContent = solved.a.toString();
        outC.textContent = solved.c.toString();
        outNext.textContent = nextOut.toString();
        return;
      }
    }

    clearLcg("Abstaining: no consistent LCG recurrence (m, a, c) explains all outputs (CSPRNG uniform control).");
  }

  /* LAB 4: CNSA 2.0 BROWSER GRADER + CYCLONEDX 1.5 CBOM */
  var SCAN_RULES = [
    { id: "NCG-001", cwe: "CWE-328", sev: "HIGH", alg: "MD5", status: "NON_COMPLIANT", prim: "hash", re: /(?:\bMD5\b|hashlib\.md5\b)/i },
    { id: "NCG-002", cwe: "CWE-328", sev: "HIGH", alg: "SHA-1", status: "NON_COMPLIANT", prim: "hash", re: /(?:\bSHA[-_]?1(?![\d.])\b|hashlib\.sha1\b)/i },
    { id: "NCG-004", cwe: "CWE-327", sev: "CRITICAL", alg: "RC4", status: "NON_COMPLIANT", prim: "block-cipher", re: /\b(?:RC4|ARC4|ARCFOUR)\b/i },
    { id: "NCG-005", cwe: "CWE-327", sev: "HIGH", alg: "Blowfish", status: "NON_COMPLIANT", prim: "block-cipher", re: /\bBlowfish\b/i },
    { id: "NCG-006", cwe: "CWE-327", sev: "CRITICAL", alg: "AES-ECB", status: "NON_COMPLIANT", prim: "block-cipher", re: /(?:\bMODE_ECB\b|\bAES[-_/ ]ECB\b|\baes-(?:128|192|256)-ecb\b|\bECB_MODE\b|\bECB\b)/i },
    { id: "NCG-008", cwe: "CWE-327", sev: "HIGH", alg: "Weak TLS/SSL", status: "NON_COMPLIANT", prim: "protocol", re: /(?:\bSSLv[23]\b|\bTLSv1\.[01]\b|\bTLSv1(?![.\d])\b|\bPROTOCOL_TLSv1(?:_1)?(?![_\d])\b|\bTLS[_ ]?1\.[01]\b)/i },
    { id: "NCG-009", cwe: "CWE-329", sev: "CRITICAL", alg: "Static IV", status: "NON_COMPLIANT", prim: "other", re: /(?:\bSTATIC_IV(?:_BYTES|_HEX)?\b|\bHARDCODED_IV\b|["']0{16,}["']|\bIV\b\s*[:=]\s*(?:b?["'](?:0{16,}|(?:\\x00){4,})["']|bytes\(\s*16\s*\)))/i },
    { id: "NCG-010", cwe: "CWE-798", sev: "CRITICAL", alg: "Hardcoded Key", status: "NON_COMPLIANT", prim: "other", re: /\b(?:DEMO_AES_KEY_HEX|LEGACY_CIPHER_KEY_MATERIAL|AES_KEY|CIPHER_KEY|CRYPTO_KEY|HARDCODED_KEY)\b\s*[:=]\s*b?["'][^"']{8,}["']/i },
    { id: "NCG-011", cwe: "CWE-338", sev: "HIGH", alg: "Non-CSPRNG", status: "NON_COMPLIANT", prim: "drbg", re: /(?:\brandom\.(?:random|randint|choice|getrandbits|randrange)\b|\bMT19937\b|\bMath\.random\b)/i },
    { id: "NCG-013", cwe: "CWE-326", sev: "MEDIUM", alg: "ECDSA/ECDH", status: "TRANSITION_REQUIRED", prim: "pke", re: /\b(?:ECDSA|ECDH|X25519|Ed25519|P-256|secp256r1)\b/i },
    { id: "NCG-014", cwe: "CWE-326", sev: "LOW", alg: "SHA-256", status: "TRANSITION_REQUIRED", prim: "hash", re: /(?:\bSHA[-_]?256\b|hashlib\.sha256\b)/i }
  ];

  var HASHLIB_MD_CALL_RE = /\bhashlib\.(?:md5|sha1|sha256|sha512)\s*\(/gi;
  var SECRET_KEY_IDENT_RE = /\b(?:[a-z0-9_]*secret[a-z0-9_]*|[a-z0-9_]*_key[a-z0-9_]*|key(?:[0-9_][a-z0-9_]*)?)\b/i;
  var LITERAL_PREFIX_CONCAT_RE = /b?["'][^"']*["']\s*\+/i;
  var SUPPRESSED_BY_NCG015 = { "NCG-001": true, "NCG-002": true, "NCG-014": true };

  var COMPLIANT_RULES = [
    { alg: "ML-KEM-1024", prim: "kem", re: /\bML[-_]?KEM[-_]?1024\b/i },
    { alg: "ML-DSA-87", prim: "signature", re: /\bML[-_]?DSA[-_]?87\b/i },
    { alg: "AES-256-GCM", prim: "block-cipher", re: /\bAES[-_]?256[-_]?GCM\b/i },
    { alg: "SHA-384", prim: "hash", re: /(?:\bSHA[-_]?384\b|hashlib\.sha384\b)/i },
    { alg: "SHA-512", prim: "hash", re: /(?:\bSHA[-_]?512(?!\s*\/\s*(?:224|256))\b|hashlib\.sha512\b)/i },
    { alg: "SHA3-384", prim: "hash", re: /(?:\bSHA3[-_]?384\b|hashlib\.sha3_384\b)/i },
    { alg: "SHA3-512", prim: "hash", re: /(?:\bSHA3[-_]?512\b|hashlib\.sha3_512\b)/i },
    { alg: "SHAKE256", prim: "xof", re: /(?:\bSHAKE[-_]?256\b|hashlib\.shake_256\b)/i },
    { alg: "KMAC256", prim: "mac", re: /\bKMAC[-_]?256\b/i },
    { alg: "BLAKE3", prim: "hash", re: /\bBLAKE3\b/i },
    { alg: "LMS", prim: "signature", re: /\bLMS\b/i },
    { alg: "XMSS", prim: "signature", re: /\bXMSS\b/i }
  ];

  var WEAK_RSA_RE = /(?:\bRSA[-_/:\s"']*(?:512|768|1024|1536)\b|\b(?:rsa[-_]?bits|rsa[-_]?key[-_]?size|key_size|modulus_bits|RSA_KEY_SIZE)["']?\s*[:=]\s*(?:512|768|1024|1536)\b)/i;
  var CLASSICAL_RSA_RE = /\bRSA\b/i;
  var THREE_DES_RE = /(?:\b3DES\b|\bTripleDES\b|\bDES[-_]?EDE3\b)/i;
  var DES_RE = /\bDES(?:[-_](?:CBC|ECB|CFB|OFB))?\b/i;

  var lastGeneratedCbom = null;

  function findLineNumber(lineStarts, charIdx) {
    var lo = 0;
    var hi = lineStarts.length;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (lineStarts[mid] <= charIdx) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    return lo;
  }

  function findNcg015CallSpans(text, lineStarts) {
    var startLines = [];
    var suppressedLines = {};
    if (!lineStarts.length) {
      return { startLines: startLines, suppressedLines: suppressedLines };
    }
    HASHLIB_MD_CALL_RE.lastIndex = 0;
    var match;
    while ((match = HASHLIB_MD_CALL_RE.exec(text)) !== null) {
      var openIdx = match.index + match[0].length - 1;
      var limit = Math.min(text.length, openIdx + 4096);
      var depth = 1;
      var quote = null;
      var escaped = false;
      var closeIdx = -1;
      for (var idx = openIdx + 1; idx < limit; idx += 1) {
        var ch = text.charAt(idx);
        if (quote !== null) {
          if (escaped) {
            escaped = false;
          } else if (ch === "\\") {
            escaped = true;
          } else if (ch === quote) {
            quote = null;
          }
        } else {
          if (ch === "'" || ch === "\"") {
            quote = ch;
          } else if (ch === "(") {
            depth += 1;
          } else if (ch === ")") {
            depth -= 1;
            if (depth === 0) {
              closeIdx = idx;
              break;
            }
          }
        }
      }
      if (closeIdx === -1) {
        HASHLIB_MD_CALL_RE.lastIndex = openIdx + 1;
        continue;
      }
      var argText = text.slice(openIdx + 1, closeIdx);
      if (argText.indexOf("+") !== -1 && (SECRET_KEY_IDENT_RE.test(argText) || LITERAL_PREFIX_CONCAT_RE.test(argText))) {
        var startLine = findLineNumber(lineStarts, match.index);
        var endLine = findLineNumber(lineStarts, closeIdx);
        startLines.push(startLine);
        for (var ln = startLine; ln <= endLine; ln += 1) {
          suppressedLines[ln] = true;
        }
        HASHLIB_MD_CALL_RE.lastIndex = closeIdx + 1;
      } else {
        HASHLIB_MD_CALL_RE.lastIndex = openIdx + 1;
      }
    }
    return { startLines: startLines, suppressedLines: suppressedLines };
  }

  function scanSnippet(text, projectName) {
    var srcText = text || "";
    var lines = srcText.split(/\r?\n/);
    var lineStarts = [];
    var offset = 0;
    var rawSegments = srcText.match(/[^\r\n]*(?:\r?\n|$)/g) || [];
    for (var sIdx = 0; sIdx < rawSegments.length; sIdx += 1) {
      if (rawSegments[sIdx].length === 0) {
        continue;
      }
      lineStarts.push(offset);
      offset += rawSegments[sIdx].length;
    }
    var ncg015Info = findNcg015CallSpans(srcText, lineStarts);
    var ncg015StartsByLine = {};
    ncg015Info.startLines.forEach(function (sl) {
      ncg015StartsByLine[sl] = (ncg015StartsByLine[sl] || 0) + 1;
    });

    var findings = [];
    var invMap = {};
    var sevCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };

    function addInv(alg, status, prim) {
      var key = status + "::" + alg;
      if (!invMap[key]) {
        invMap[key] = { algorithm: alg, cnsa2_status: status, primitive: prim, count: 0 };
      }
      invMap[key].count += 1;
    }

    lines.forEach(function (rawLine, idx) {
      var lineNo = idx + 1;

      if (WEAK_RSA_RE.test(rawLine)) {
        findings.push({ line: lineNo, rule_id: "NCG-007", severity: "CRITICAL", algorithm: "RSA (<2048)", cnsa2_status: "NON_COMPLIANT" });
        sevCounts.CRITICAL += 1;
        addInv("RSA (<2048)", "NON_COMPLIANT", "pke");
      } else if (CLASSICAL_RSA_RE.test(rawLine)) {
        findings.push({ line: lineNo, rule_id: "NCG-012", severity: "MEDIUM", algorithm: "RSA", cnsa2_status: "TRANSITION_REQUIRED" });
        sevCounts.MEDIUM += 1;
        addInv("RSA", "TRANSITION_REQUIRED", "pke");
      }

      var has3des = THREE_DES_RE.test(rawLine);
      if (has3des) {
        findings.push({ line: lineNo, rule_id: "NCG-003", severity: "CRITICAL", algorithm: "3DES", cnsa2_status: "NON_COMPLIANT" });
        sevCounts.CRITICAL += 1;
        addInv("3DES", "NON_COMPLIANT", "block-cipher");
      } else if (DES_RE.test(rawLine)) {
        findings.push({ line: lineNo, rule_id: "NCG-003", severity: "CRITICAL", algorithm: "DES", cnsa2_status: "NON_COMPLIANT" });
        sevCounts.CRITICAL += 1;
        addInv("DES", "NON_COMPLIANT", "block-cipher");
      }

      var ncg015Hit = !!ncg015Info.suppressedLines[lineNo];
      var ncg015Count = ncg015StartsByLine[lineNo] || 0;
      for (var nIdx = 0; nIdx < ncg015Count; nIdx += 1) {
        findings.push({ line: lineNo, rule_id: "NCG-015", severity: "HIGH", algorithm: "Secret-Prefix Hash MAC", cnsa2_status: "NON_COMPLIANT" });
        sevCounts.HIGH += 1;
        addInv("Secret-Prefix Hash MAC", "NON_COMPLIANT", "mac");
      }
      SCAN_RULES.forEach(function (r) {
        if (ncg015Hit && SUPPRESSED_BY_NCG015[r.id]) {
          return;
        }
        if (r.re.test(rawLine)) {
          findings.push({ line: lineNo, rule_id: r.id, severity: r.sev, algorithm: r.alg, cnsa2_status: r.status });
          sevCounts[r.sev] += 1;
          addInv(r.alg, r.status, r.prim);
        }
      });

      if (!ncg015Hit) {
        COMPLIANT_RULES.forEach(function (c) {
          if (c.re.test(rawLine)) {
            addInv(c.alg, "COMPLIANT", c.prim);
          }
        });
      }
    });

    var inventory = Object.keys(invMap).sort().map(function (k) { return invMap[k]; });
    var cCount = 0;
    var tCount = 0;
    var nCount = 0;
    inventory.forEach(function (item) {
      if (item.cnsa2_status === "COMPLIANT") { cCount += item.count; }
      else if (item.cnsa2_status === "TRANSITION_REQUIRED") { tCount += item.count; }
      else { nCount += item.count; }
    });

    var totalAssets = cCount + tCount + nCount;
    var readiness = 100.0;
    var grade = "A";
    if (totalAssets > 0) {
      var base = ((1.0 * cCount + 0.4 * tCount) / totalAssets) * 100.0;
      var penalty = 12 * sevCounts.CRITICAL + 6 * sevCounts.HIGH + 2 * sevCounts.MEDIUM;
      readiness = Math.round(Math.max(0.0, Math.min(100.0, base - penalty)) * 10) / 10;
      if (readiness >= 90.0 && sevCounts.CRITICAL === 0 && sevCounts.HIGH === 0) { grade = "A"; }
      else if (readiness >= 75.0 && sevCounts.CRITICAL === 0) { grade = "B"; }
      else if (readiness >= 60.0) { grade = "C"; }
      else if (readiness >= 40.0) { grade = "D"; }
      else { grade = "F"; }
    }

    var components = inventory.map(function (item, idx) {
      var slug = item.algorithm.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var cryptoProps = item.primitive === "protocol"
        ? { assetType: "protocol", protocolProperties: { type: "tls", version: item.algorithm } }
        : { assetType: "algorithm", algorithmProperties: { primitive: item.primitive, parameterSetIdentifier: item.algorithm } };
      return {
        type: "cryptographic-asset",
        "bom-ref": "crypto-" + (idx + 1) + "-" + slug,
        name: item.algorithm,
        cryptoProperties: cryptoProps,
        properties: [
          { name: "nuclide:cnsa2_status", value: item.cnsa2_status },
          { name: "nuclide:occurrences", value: String(item.count) }
        ]
      };
    });

    var cbom = {
      bomFormat: "CycloneDX",
      specVersion: "1.5",
      serialNumber: "urn:uuid:00000000-0000-4000-8000-" + String(totalAssets + 100000000000).slice(0, 12),
      version: 1,
      metadata: {
        timestamp: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
        tools: [{ vendor: "NuClide Research", name: "nuclide-cryptogate-browser", version: "0.1.0" }],
        component: { type: "application", name: projectName || "browser-target" },
        properties: [
          { name: "nuclide:cnsa2_readiness_pct", value: readiness.toFixed(1) },
          { name: "nuclide:grade", value: grade },
          { name: "nuclide:advisory_only", value: "true" }
        ]
      },
      components: components
    };

    return {
      grade: grade,
      readiness: readiness,
      findings: findings,
      inventory: inventory,
      cbom: cbom
    };
  }

  function runCnsaLab() {
    var project = document.getElementById("cnsaProjectInput").value.trim() || "browser-target";
    var code = document.getElementById("cnsaCodeInput").value;
    var res = scanSnippet(code, project);
    lastGeneratedCbom = res.cbom;

    document.getElementById("cnsaGrade").textContent = res.grade;
    document.getElementById("cnsaReadiness").textContent = res.readiness.toFixed(1) + "%";
    document.getElementById("cnsaFindingCount").textContent = String(res.findings.length);
    document.getElementById("cnsaAssetCount").textContent = String(res.cbom.components.length);

    var tbody = document.getElementById("cnsaFindingsBody");
    tbody.textContent = "";
    if (!res.findings.length) {
      var trEmpty = el("tr");
      var tdEmpty = el("td", { colspan: "5" }, "0 weak-crypto findings detected. CNSA 2.0 assets recorded in downloadable CycloneDX 1.5 CBOM.");
      trEmpty.appendChild(tdEmpty);
      tbody.appendChild(trEmpty);
      return;
    }

    var frag = document.createDocumentFragment();
    res.findings.forEach(function (f) {
      var tr = el("tr");
      tr.appendChild(el("td", { "data-label": "Line" }, String(f.line)));
      var tdRule = el("td", { "data-label": "Rule" });
      tdRule.appendChild(el("code", null, f.rule_id));
      tr.appendChild(tdRule);
      tr.appendChild(el("td", { "data-label": "Severity" }, f.severity));
      tr.appendChild(el("td", { "data-label": "Algorithm" }, f.algorithm));
      tr.appendChild(el("td", { "data-label": "Status" }, f.cnsa2_status));
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
  }

  function downloadCbom() {
    if (!lastGeneratedCbom) {
      runCnsaLab();
    }
    var payload = JSON.stringify(lastGeneratedCbom, null, 2) + "\n";
    var blob = new Blob([payload], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "nuclide_cnsa2_cbom_cyclonedx_1_5.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* LAB 5: ROUND-DIFFUSION CLIFF EXPLORER */
  var activeCipherKey = "sha512_rounds";

  function renderDiffusionCliff() {
    var curve = DIFFUSION_CURVES[activeCipherKey] || DIFFUSION_CURVES.sha512_rounds;
    document.getElementById("t13ExperimentalFlagBox").textContent = curve.note;
    document.getElementById("t13ChartTitle").textContent = curve.label + " (log10(1 + |Z|) Diffusion Cliff)";

    var tbody = document.getElementById("t13TableBody");
    tbody.textContent = "";
    var tbodyFrag = document.createDocumentFragment();
    curve.points.forEach(function (pt) {
      var tr = el("tr");
      tr.appendChild(el("td", { "data-label": "Rounds" }, String(pt.rounds)));
      tr.appendChild(el("td", { "data-label": "Distinguisher Z" }, pt.z_score.toFixed(4)));
      var statCell = pt.m2_unbiased === null
        ? ("N/A (calibrated_score=" + pt.calibrated_score.toFixed(6) + ")")
        : (pt.m2_unbiased.toFixed(6) + (pt.sac_mean !== undefined ? (" (SAC=" + pt.sac_mean.toFixed(4) + ")") : ""));
      tr.appendChild(el("td", { "data-label": "Coincidence M2" }, statCell));
      tr.appendChild(el("td", { "data-label": "Est. S_min" }, String(pt.estimated_s_min)));
      tr.appendChild(el("td", { "data-label": "Gate Verdict" }, pt.action));
      tbodyFrag.appendChild(tr);
    });
    tbody.appendChild(tbodyFrag);

    var svg = document.getElementById("t13SvgChart");
    svg.textContent = "";

    var w = 640;
    var h = 300;
    var padL = 62;
    var padR = 28;
    var padT = 26;
    var padB = 46;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: w, height: h, fill: "#10060B", rx: 8 }));

    var maxLog = (activeCipherKey === "sha512_rounds" || activeCipherKey === "kloster_sponge_tree_512") ? 5.0 : 4.2;
    var maxTick = Math.floor(maxLog);
    for (var tick = 0; tick <= maxTick; tick += 1) {
      var yTick = padT + plotH - (tick / maxLog) * plotH;
      svg.appendChild(svgEl("line", {
        x1: padL, y1: yTick.toFixed(1), x2: w - padR, y2: yTick.toFixed(1),
        stroke: "rgba(255,255,255,0.12)", "stroke-dasharray": "3 3"
      }));
      svg.appendChild(svgEl("text", {
        x: padL - 8, y: (yTick + 4).toFixed(1), "text-anchor": "end",
        fill: "#CBB7C0", "font-family": "IBM Plex Mono, monospace", "font-size": 10
      }, "10^" + tick));
    }

    var pts = curve.points;
    var n = pts.length;
    var polyCoords = [];

    pts.forEach(function (pt, idx) {
      var cx = padL + (n === 1 ? plotW / 2 : (idx / (n - 1)) * plotW);
      var logVal = Math.log10(1 + Math.max(0, pt.z_score));
      var cy = padT + plotH - Math.min(1, logVal / maxLog) * plotH;
      polyCoords.push(cx.toFixed(1) + "," + cy.toFixed(1));
    });

    if (polyCoords.length > 1) {
      svg.appendChild(svgEl("polyline", {
        points: polyCoords.join(" "),
        fill: "none",
        stroke: "#18B8BF",
        "stroke-width": 2.5
      }));
    }

    pts.forEach(function (pt, idx) {
      var cx = padL + (n === 1 ? plotW / 2 : (idx / (n - 1)) * plotW);
      var logVal = Math.log10(1 + Math.max(0, pt.z_score));
      var cy = padT + plotH - Math.min(1, logVal / maxLog) * plotH;
      var isSignal = pt.action === "DECIDE_SIGNAL";

      if (pt.rounds === curve.cliffRound && activeCipherKey !== "speck_endpoints") {
        svg.appendChild(svgEl("line", {
          x1: cx.toFixed(1), y1: padT, x2: cx.toFixed(1), y2: padT + plotH,
          stroke: "#F8CC30", "stroke-width": 1.6, "stroke-dasharray": "5 3"
        }));
        svg.appendChild(svgEl("text", {
          x: cx.toFixed(1), y: padT - 8, "text-anchor": "middle",
          fill: "#F8CC30", "font-family": "IBM Plex Mono, monospace", "font-size": 10.5, "font-weight": 700
        }, "CLIFF r=" + curve.cliffRound));
      }

      svg.appendChild(svgEl("circle", {
        cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6,
        fill: isSignal ? "#F43F5E" : "#76EEA5",
        stroke: "#FFFFFF", "stroke-width": 1.5
      }));

      svg.appendChild(svgEl("text", {
        x: cx.toFixed(1), y: h - 18, "text-anchor": "middle",
        fill: "#F4E7EC", "font-family": "IBM Plex Mono, monospace", "font-size": 11
      }, "r=" + pt.rounds));

      svg.appendChild(svgEl("text", {
        x: cx.toFixed(1), y: (cy - 10).toFixed(1), "text-anchor": "middle",
        fill: isSignal ? "#FF758F" : "#76EEA5",
        "font-family": "IBM Plex Mono, monospace", "font-size": 9.5
      }, pt.z_score >= 100 ? pt.z_score.toFixed(0) : pt.z_score.toFixed(2)));
    });
  }

  function renderNextgenBenchmark() {
    var tbody = document.getElementById("nextgenBenchBody");
    if (!tbody) {
      return;
    }
    tbody.textContent = "";
    var frag = document.createDocumentFragment();
    NEXTGEN_BENCH_ROWS.forEach(function (row) {
      var tr = el("tr");
      var tdPrim = el("td", { "data-label": "Primitive" });
      tdPrim.appendChild(el("strong", null, row.primitive));
      tr.appendChild(tdPrim);

      var tdBackend = el("td", { "data-label": "Backend" });
      tdBackend.appendChild(el("code", null, row.backend));
      tr.appendChild(tdBackend);

      tr.appendChild(el("td", { "data-label": "Size (B)" }, row.sizeBytes));
      tr.appendChild(el("td", { "data-label": "Len-Ext Proof" }, row.lenExtProof));
      tr.appendChild(el("td", { "data-label": "CNSA 2.0 Status" }, row.cnsa2Status));
      tr.appendChild(el("td", { "data-label": "Quantum Sec" }, row.quantumSec));
      tr.appendChild(el("td", { "data-label": "64 KiB / Ops" }, row.perfMetric));

      var tdFlags = el("td", { "data-label": "Flags & Notes" });
      tdFlags.appendChild(el("span", {
        className: row.experimental ? "bench-flag-exp" : "bench-flag-ok"
      }, row.experimental ? "experimental_only=True" : "production_ready=True"));
      tdFlags.appendChild(document.createTextNode(" " + row.flagsNote));
      tr.appendChild(tdFlags);
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
  }

  /* LAB 6: PURE-JS BIGINT 64-BIT FIPS 180-4 SHA-512 LENGTH EXTENSION VS REFUSALS */
  var SHA512_MASK64 = 0xffffffffffffffffn;
  var SHA512_IV = [
    0x6a09e667f3bcc908n,
    0xbb67ae8584caa73bn,
    0x3c6ef372fe94f82bn,
    0xa54ff53a5f1d36f1n,
    0x510e527fade682d1n,
    0x9b05688c2b3e6c1fn,
    0x1f83d9abfb41bd6bn,
    0x5be0cd19137e2179n
  ];
  var SHA512_K = [
    0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
    0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
    0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
    0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
    0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
    0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
    0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
    0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
    0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
    0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n
  ];

  var SHA512_IMMUNE_REASONS = {
    hmac_sha512: "HMAC-SHA-512 wraps the inner digest inside an outer keyed compression H((K^opad) || inner), blocking state continuation.",
    sha512_256: "FIPS 180-4 SHA-512/256 truncates half of the 512-bit internal chaining state (h4..h7), making state recovery impossible.",
    sha3_512: "FIPS 202 SHA3-512 uses a Keccak-f[1600] sponge with c=1024 hidden capacity; natively immune to length extension.",
    blake2b: "RFC 7693 BLAKE2b sets finalization flag f0 = 0xFFFFFFFFFFFFFFFF and parameter domain separation, blocking extension.",
    blake3: "BLAKE3 binds CHUNK_START/CHUNK_END/PARENT and ROOT domain-separation flags inside a Merkle tree, blocking extension."
  };

  function rotr64(x, n) {
    var s = BigInt(n);
    return ((x >> s) | (x << (64n - s))) & SHA512_MASK64;
  }

  function sha512PaddingForLength(totalLenBytes) {
    var rem = (totalLenBytes + 1) % 128;
    var zeroCount = (112 - rem + 128) % 128;
    var out = [0x80];
    for (var i = 0; i < zeroCount; i += 1) {
      out.push(0);
    }
    var bitLen = BigInt(totalLenBytes) * 8n;
    for (var shift = 120n; shift >= 0n; shift -= 8n) {
      out.push(Number((bitLen >> shift) & 0xffn));
    }
    return out;
  }

  function sha512CompressBlock(stateWords, blockBytes, offset) {
    var w = new Array(80);
    var t;
    for (t = 0; t < 16; t += 1) {
      var word = 0n;
      var base = offset + t * 8;
      for (var b = 0; b < 8; b += 1) {
        word = (word << 8n) | BigInt(blockBytes[base + b]);
      }
      w[t] = word;
    }
    for (t = 16; t < 80; t += 1) {
      var s0 = rotr64(w[t - 15], 1) ^ rotr64(w[t - 15], 8) ^ (w[t - 15] >> 7n);
      var s1 = rotr64(w[t - 2], 19) ^ rotr64(w[t - 2], 61) ^ (w[t - 2] >> 6n);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) & SHA512_MASK64;
    }

    var a = stateWords[0];
    var b0 = stateWords[1];
    var c = stateWords[2];
    var d = stateWords[3];
    var e = stateWords[4];
    var f = stateWords[5];
    var g = stateWords[6];
    var h = stateWords[7];

    for (t = 0; t < 80; t += 1) {
      var bigS1 = rotr64(e, 14) ^ rotr64(e, 18) ^ rotr64(e, 41);
      var ch = (e & f) ^ ((e ^ SHA512_MASK64) & g);
      var t1 = (h + bigS1 + ch + SHA512_K[t] + w[t]) & SHA512_MASK64;
      var bigS0 = rotr64(a, 28) ^ rotr64(a, 34) ^ rotr64(a, 39);
      var maj = (a & b0) ^ (a & c) ^ (b0 & c);
      var t2 = (bigS0 + maj) & SHA512_MASK64;
      h = g;
      g = f;
      f = e;
      e = (d + t1) & SHA512_MASK64;
      d = c;
      c = b0;
      b0 = a;
      a = (t1 + t2) & SHA512_MASK64;
    }

    return [
      (stateWords[0] + a) & SHA512_MASK64,
      (stateWords[1] + b0) & SHA512_MASK64,
      (stateWords[2] + c) & SHA512_MASK64,
      (stateWords[3] + d) & SHA512_MASK64,
      (stateWords[4] + e) & SHA512_MASK64,
      (stateWords[5] + f) & SHA512_MASK64,
      (stateWords[6] + g) & SHA512_MASK64,
      (stateWords[7] + h) & SHA512_MASK64
    ];
  }

  function sha512WordsToHex(words) {
    return words.map(function (w) {
      var hex = w.toString(16);
      while (hex.length < 16) {
        hex = "0" + hex;
      }
      return hex;
    }).join("");
  }

  function sha512DigestHex(msgBytes) {
    var pad = sha512PaddingForLength(msgBytes.length);
    var full = msgBytes.concat(pad);
    var st = SHA512_IV.slice();
    for (var off = 0; off < full.length; off += 128) {
      st = sha512CompressBlock(st, full, off);
    }
    return sha512WordsToHex(st);
  }

  function forgeSha512LengthExtension(origDigestHex, origMsgBytes, guessedKeyLen, appendBytes, scheme) {
    if (SHA512_IMMUNE_REASONS[scheme]) {
      return {
        status: "REFUSED_IMPOSSIBLE",
        scheme: scheme,
        recovered: null,
        summary: "Refused (" + scheme + "): " + SHA512_IMMUNE_REASONS[scheme]
      };
    }
    if (scheme !== "sha512_prefix_mac") {
      return {
        status: "REFUSED_IMPOSSIBLE",
        scheme: scheme,
        recovered: null,
        summary: "Refused: unrecognized scheme " + scheme + "."
      };
    }
    if (!Number.isInteger(guessedKeyLen) || guessedKeyLen < 0 || guessedKeyLen > 4096) {
      return {
        status: "REFUSED_IMPOSSIBLE",
        scheme: scheme,
        recovered: null,
        summary: "Refused: guessed_key_len must be an integer in [0, 4096]."
      };
    }
    var digestBytes = parseHexToBytes(origDigestHex);
    if (!digestBytes || digestBytes.length !== 64) {
      return {
        status: "REFUSED_IMPOSSIBLE",
        scheme: scheme,
        recovered: null,
        summary: "Refused: SHA-512 digest must decode to exactly 64 bytes (128 hex chars)."
      };
    }

    var prefixLen = guessedKeyLen + origMsgBytes.length;
    var gluePad = sha512PaddingForLength(prefixLen);
    var forgedSuffix = origMsgBytes.concat(gluePad, appendBytes);
    var forgedTotalLen = guessedKeyLen + forgedSuffix.length;
    var finalPad = sha512PaddingForLength(forgedTotalLen);
    var continuation = appendBytes.concat(finalPad);

    var state = [];
    for (var i = 0; i < 8; i += 1) {
      var word = 0n;
      for (var j = 0; j < 8; j += 1) {
        word = (word << 8n) | BigInt(digestBytes[i * 8 + j]);
      }
      state.push(word);
    }
    for (var off = 0; off < continuation.length; off += 128) {
      state = sha512CompressBlock(state, continuation, off);
    }

    return {
      status: "DECIDE_SIGNAL",
      scheme: scheme,
      recovered: {
        glue_padding_hex: bytesToHex(gluePad),
        forged_msg_suffix_hex: bytesToHex(forgedSuffix),
        forged_digest_hex: sha512WordsToHex(state)
      },
      forgedSuffixBytes: forgedSuffix,
      summary: "FIPS 180-4 SHA-512 length extension succeeded on sha512_prefix_mac (guessed_key_len=" + guessedKeyLen + ", glue_pad=" + gluePad.length + "B)."
    };
  }

  function renderSha512RefusalMatrix(origDigestHex, origBytes, keyLen, appendBytes) {
    var box = document.getElementById("sha512RefusalMatrix");
    if (!box) {
      return;
    }
    box.textContent = "";
    var immuneKeys = ["hmac_sha512", "sha512_256", "sha3_512", "blake2b", "blake3"];
    var frag = document.createDocumentFragment();
    immuneKeys.forEach(function (scheme) {
      var res = forgeSha512LengthExtension(origDigestHex, origBytes, keyLen, appendBytes, scheme);
      var card = el("div", { className: "refusal-pill-card" });
      card.appendChild(el("strong", null, scheme));
      card.appendChild(el("span", null, res.status + " (recovered=" + String(res.recovered) + ")"));
      card.appendChild(el("small", null, SHA512_IMMUNE_REASONS[scheme]));
      frag.appendChild(card);
    });
    box.appendChild(frag);
  }

  function runSha512Lab() {
    var schemeEl = document.getElementById("sha512SchemeSelect");
    var digestEl = document.getElementById("sha512DigestInput");
    var origEl = document.getElementById("sha512OrigMsgInput");
    var keyLenEl = document.getElementById("sha512KeyLenInput");
    var appendEl = document.getElementById("sha512AppendInput");
    if (!schemeEl || !digestEl) {
      return;
    }

    var scheme = schemeEl.value;
    var origDigestHex = digestEl.value.trim();
    var origBytes = utf8ToBytes(origEl.value || "");
    var keyLenRaw = Number(keyLenEl.value);
    var keyLen = Number.isInteger(keyLenRaw) ? keyLenRaw : -1;
    var appendBytes = utf8ToBytes(appendEl.value || "");

    var res = forgeSha512LengthExtension(origDigestHex, origBytes, keyLen, appendBytes, scheme);
    var badge = document.getElementById("sha512StatusBadge");
    var metrics = document.getElementById("sha512Metrics");
    var summary = document.getElementById("sha512Summary");
    var outGlue = document.getElementById("sha512GluePadHex");
    var outSuffix = document.getElementById("sha512ForgedSuffixHex");
    var outDigest = document.getElementById("sha512ForgedDigestHex");
    var outOracle = document.getElementById("sha512OracleCheck");

    setVerdictBadge(badge, res.status);
    summary.textContent = res.summary;

    if (res.status === "DECIDE_SIGNAL" && res.recovered) {
      var demoSecretBytes = utf8ToBytes(PRESETS.sha512DemoSecret);
      var demoExpectedOrig = sha512DigestHex(demoSecretBytes.concat(origBytes));
      var oracleNote = "Custom digest (no secret key provided; forged digest computed solely from 64B state + padding)";
      if (origDigestHex.toLowerCase() === demoExpectedOrig && keyLen === demoSecretBytes.length) {
        var oracleDigest = sha512DigestHex(demoSecretBytes.concat(res.forgedSuffixBytes));
        oracleNote = oracleDigest === res.recovered.forged_digest_hex
          ? "BIT-EXACT MATCH against SHA-512(demo_secret || forged_suffix)!"
          : "Oracle mismatch";
      }
      metrics.textContent = "scheme=" + scheme + " | key_len=" + keyLen + " | glue=" + (res.recovered.glue_padding_hex.length / 2) + "B";
      outGlue.textContent = res.recovered.glue_padding_hex;
      outSuffix.textContent = res.recovered.forged_msg_suffix_hex;
      outDigest.textContent = res.recovered.forged_digest_hex;
      outOracle.textContent = oracleNote;
    } else {
      metrics.textContent = "scheme=" + scheme + " | recovered = null";
      outGlue.textContent = "null (refused)";
      outSuffix.textContent = "null (refused)";
      outDigest.textContent = "null (refused)";
      outOracle.textContent = "100% sound refusal (recovered = null)";
    }

    renderSha512RefusalMatrix(origDigestHex, origBytes, keyLen, appendBytes);
  }

  function loadSha512Preset(scheme) {
    var secretBytes = utf8ToBytes(PRESETS.sha512DemoSecret);
    var origBytes = utf8ToBytes(PRESETS.sha512OrigMsg);
    var demoDigest = sha512DigestHex(secretBytes.concat(origBytes));
    document.getElementById("sha512SchemeSelect").value = scheme;
    document.getElementById("sha512DigestInput").value = demoDigest;
    document.getElementById("sha512OrigMsgInput").value = PRESETS.sha512OrigMsg;
    document.getElementById("sha512KeyLenInput").value = PRESETS.sha512KeyLen;
    document.getElementById("sha512AppendInput").value = PRESETS.sha512Append;
    runSha512Lab();
  }

  function setPresetButtonGroup(activeBtn, otherBtn) {
    activeBtn.classList.add("is-active");
    otherBtn.classList.remove("is-active");
  }

  function bindAll() {
    var ecbPos = document.getElementById("ecbPresetPos");
    var ecbNeg = document.getElementById("ecbPresetNeg");
    ecbPos.addEventListener("click", function () {
      setPresetButtonGroup(ecbPos, ecbNeg);
      document.getElementById("ecbHexInput").value = PRESETS.ecbPos;
      runEcbLab();
    });
    ecbNeg.addEventListener("click", function () {
      setPresetButtonGroup(ecbNeg, ecbPos);
      document.getElementById("ecbHexInput").value = PRESETS.ecbNeg;
      runEcbLab();
    });
    document.getElementById("ecbRunBtn").addEventListener("click", runEcbLab);

    var ctrPos = document.getElementById("ctrPresetPos");
    var ctrNeg = document.getElementById("ctrPresetNeg");
    ctrPos.addEventListener("click", function () {
      setPresetButtonGroup(ctrPos, ctrNeg);
      document.getElementById("ctrCt1Input").value = PRESETS.ctrPos.ct1;
      document.getElementById("ctrCt2Input").value = PRESETS.ctrPos.ct2;
      document.getElementById("ctrPt1Input").value = PRESETS.ctrPos.pt1;
      runCtrLab();
    });
    ctrNeg.addEventListener("click", function () {
      setPresetButtonGroup(ctrNeg, ctrPos);
      document.getElementById("ctrCt1Input").value = PRESETS.ctrNeg.ct1;
      document.getElementById("ctrCt2Input").value = PRESETS.ctrNeg.ct2;
      document.getElementById("ctrPt1Input").value = PRESETS.ctrNeg.pt1;
      runCtrLab();
    });
    document.getElementById("ctrRunBtn").addEventListener("click", runCtrLab);

    var lcgPos = document.getElementById("lcgPresetPos");
    var lcgNeg = document.getElementById("lcgPresetNeg");
    lcgPos.addEventListener("click", function () {
      setPresetButtonGroup(lcgPos, lcgNeg);
      document.getElementById("lcgOutputsInput").value = PRESETS.lcgPos.outputs;
      document.getElementById("lcgModulusInput").value = PRESETS.lcgPos.modulus;
      runLcgLab();
    });
    lcgNeg.addEventListener("click", function () {
      setPresetButtonGroup(lcgNeg, lcgPos);
      document.getElementById("lcgOutputsInput").value = PRESETS.lcgNeg.outputs;
      document.getElementById("lcgModulusInput").value = PRESETS.lcgNeg.modulus;
      runLcgLab();
    });
    document.getElementById("lcgRunBtn").addEventListener("click", runLcgLab);

    var cnsaLegacy = document.getElementById("cnsaPresetLegacy");
    var cnsaClean = document.getElementById("cnsaPresetClean");
    cnsaLegacy.addEventListener("click", function () {
      setPresetButtonGroup(cnsaLegacy, cnsaClean);
      document.getElementById("cnsaProjectInput").value = "legacy-payment-bridge";
      document.getElementById("cnsaCodeInput").value = PRESETS.cnsaLegacy;
      runCnsaLab();
    });
    cnsaClean.addEventListener("click", function () {
      setPresetButtonGroup(cnsaClean, cnsaLegacy);
      document.getElementById("cnsaProjectInput").value = "pqc-cnsa2-gateway";
      document.getElementById("cnsaCodeInput").value = PRESETS.cnsaClean;
      runCnsaLab();
    });
    document.getElementById("cnsaScanBtn").addEventListener("click", runCnsaLab);
    document.getElementById("cnsaDownloadBtn").addEventListener("click", downloadCbom);

    var cipherBtns = document.querySelectorAll(".cipher-tabs .chip-btn");
    cipherBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        cipherBtns.forEach(function (b) {
          var sel = b === btn;
          b.classList.toggle("is-active", sel);
          b.setAttribute("aria-selected", sel ? "true" : "false");
        });
        activeCipherKey = btn.getAttribute("data-cipher");
        renderDiffusionCliff();
      });
    });

    var sha512PresetBtns = [
      { id: "sha512PresetPos", scheme: "sha512_prefix_mac" },
      { id: "sha512PresetHmac", scheme: "hmac_sha512" },
      { id: "sha512PresetTrunc", scheme: "sha512_256" },
      { id: "sha512PresetSha3", scheme: "sha3_512" },
      { id: "sha512PresetBlake2b", scheme: "blake2b" },
      { id: "sha512PresetBlake3", scheme: "blake3" }
    ];
    sha512PresetBtns.forEach(function (item) {
      var btnEl = document.getElementById(item.id);
      if (!btnEl) {
        return;
      }
      btnEl.addEventListener("click", function () {
        sha512PresetBtns.forEach(function (other) {
          var ob = document.getElementById(other.id);
          if (ob) {
            ob.classList.toggle("is-active", other.id === item.id);
          }
        });
        loadSha512Preset(item.scheme);
      });
    });
    var sha512Run = document.getElementById("sha512RunBtn");
    if (sha512Run) {
      sha512Run.addEventListener("click", runSha512Lab);
    }
    var sha512AllRef = document.getElementById("sha512RunAllRefusalsBtn");
    if (sha512AllRef) {
      sha512AllRef.addEventListener("click", function () {
        loadSha512Preset("hmac_sha512");
      });
    }
  }

  function init() {
    document.getElementById("ecbHexInput").value = PRESETS.ecbPos;
    document.getElementById("ctrCt1Input").value = PRESETS.ctrPos.ct1;
    document.getElementById("ctrCt2Input").value = PRESETS.ctrPos.ct2;
    document.getElementById("ctrPt1Input").value = PRESETS.ctrPos.pt1;
    document.getElementById("lcgOutputsInput").value = PRESETS.lcgPos.outputs;
    document.getElementById("lcgModulusInput").value = PRESETS.lcgPos.modulus;
    document.getElementById("cnsaProjectInput").value = "legacy-payment-bridge";
    document.getElementById("cnsaCodeInput").value = PRESETS.cnsaLegacy;

    bindAll();
    runEcbLab();
    runCtrLab();
    runLcgLab();
    runCnsaLab();
    renderDiffusionCliff();
    renderNextgenBenchmark();
    loadSha512Preset("sha512_prefix_mac");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
