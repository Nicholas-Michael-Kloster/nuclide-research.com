/* Zoe Swellmark Autonomy Console 64 - Embedded Archival Presets, Verified Dock Snapshots & .D64 Manifest
 * Creative Intelligence | Commercial IP Lock Edition
 * Non-clinical computational research, archival, and educational instrumentation only.
 */
(function (global) {
  'use strict';

  var PTEST_P8_BYTES = Uint8Array.from([
    10, 0, 51, 102, 128, 166, 179, 204, 230, 26, 153, 191
  ]);

  var KNEEW3D2_P8_BYTES = Uint8Array.from([
    80, 56, 65, 70, 1, 0, 184, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    194, 201, 207, 213, 218, 223, 226, 228, 229, 229, 227, 225, 221, 215, 209, 202,
    195, 186, 178, 169, 161, 152, 145, 138, 131, 126, 122, 119, 118, 118, 119, 121,
    124, 129, 134, 140, 146, 153, 160, 167, 174, 180, 185, 190, 194, 197, 199, 200,
    200, 199, 197, 194, 190, 186, 181, 176, 171, 166, 161, 157, 153, 150, 148, 147,
    146, 147, 149, 152, 156, 161, 167, 173, 180, 187, 194, 201, 207, 213, 218, 223,
    226, 228, 229, 229, 227, 225, 221, 215, 209, 202, 195, 186, 178, 169, 161, 152,
    145, 138, 131, 126, 122, 119, 118, 118, 119, 121, 124, 129, 134, 140, 146, 153,
    160, 167, 174, 180, 185, 190, 194, 197, 199, 200, 200, 199, 197, 194, 190, 186,
    181, 176, 171, 166, 161, 157, 153, 150, 148, 147, 146, 147, 149, 152, 156, 161,
    167, 173, 180, 187, 194, 201, 207, 213, 218, 223, 226, 228, 229, 229, 227, 225,
    221, 215, 209, 202, 195, 186, 178, 169, 161, 152, 145, 138, 131, 126, 122, 119,
    118, 118, 119, 121, 124, 129, 134, 140
  ]);

  var STSW3D2_P8_BYTES = Uint8Array.from([
    80, 56, 65, 70, 1, 5, 24, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    196, 198, 199, 201, 203, 205, 207, 208, 210, 212, 220, 221,
    237, 239, 241, 242, 243, 243, 243, 244, 244, 245, 245, 245
  ]);

  var SUBJ07W3_SEQ_TEXT =
    'PATIENT:SUBJ07\rSESSION:W3D2\rP_TYPE:KNEE_GAIT\rN:184\rMEAN:0.681\rMEDIAN:0.681\rP25:0.574\rP75:0.786\rACC_TIER:0.870\rGOOD_TIER:0.467\rHIGH_TIER:0.147\rMASTERY:0.654\rEND\r' +
    'PATIENT:SUBJ07\rSESSION:W3D2\rP_TYPE:STS\rN:24\rMEAN:0.881\rMEDIAN:0.898\rP25:0.808\rP75:0.953\rACC_TIER:1.000\rGOOD_TIER:1.000\rHIGH_TIER:0.583\rMASTERY:0.845\rEND\r' +
    'PATIENT:SUBJ07\rSESSION:W3D2\rP_TYPE:FREE_GAIT\rN:32\rMEAN:0.861\rMEDIAN:0.858\rP25:0.821\rP75:0.901\rACC_TIER:1.000\rGOOD_TIER:1.000\rHIGH_TIER:0.594\rMASTERY:0.827\rEND\r';

  var P8_PRESETS = {
    'PTEST.P8': {
      id: 'PTEST.P8',
      label: 'PTEST.P8 (Golden Sample AUTOSMALL, N=10)',
      format: 'AUTOSMALL',
      bytes: PTEST_P8_BYTES
    },
    'KNEEW3D2.P8': {
      id: 'KNEEW3D2.P8',
      label: 'KNEEW3D2.P8 (P8AF knee_gait, N=184)',
      format: 'P8AF',
      bytes: KNEEW3D2_P8_BYTES
    },
    'STSW3D2.P8': {
      id: 'STSW3D2.P8',
      label: 'STSW3D2.P8 (P8AF sts, N=24)',
      format: 'P8AF',
      bytes: STSW3D2_P8_BYTES
    }
  };

  var DOCK_SCENARIOS = {
    early_recovery: {
      id: 'early_recovery',
      label: 'Early Recovery (Stability Focus)',
      assisted_ref: 0.720,
      sts: {
        score: 0.764,
        byte_val: 195,
        summary: 'tier=Good | time=2.45s | trunk=36deg | stability=0.78 | comfort=0.80'
      },
      free_gait: {
        score: 0.738,
        byte_val: 188,
        summary: 'tier=Good | speed=0.68 m/s | symmetry=0.86 | stability=0.79 | effort=0.68'
      }
    },
    mid_steady: {
      id: 'mid_steady',
      label: 'Mid-Phase Progression (SUBJ07 W3D2)',
      assisted_ref: 0.780,
      sts: {
        score: 0.906,
        byte_val: 231,
        summary: 'tier=High Mastery | time=2.00s | trunk=30deg | stability=0.88 | comfort=0.85'
      },
      free_gait: {
        score: 0.875,
        byte_val: 223,
        summary: 'tier=High Mastery | speed=0.85 m/s | symmetry=0.93 | stability=0.85 | effort=0.75'
      }
    },
    late_mastery: {
      id: 'late_mastery',
      label: 'Late-Phase High Mastery',
      assisted_ref: 0.860,
      sts: {
        score: 0.942,
        byte_val: 240,
        summary: 'tier=High Mastery | time=1.65s | trunk=26deg | stability=0.95 | comfort=0.92'
      },
      free_gait: {
        score: 0.918,
        byte_val: 234,
        summary: 'tier=High Mastery | speed=1.02 m/s | symmetry=0.96 | stability=0.93 | effort=0.88'
      }
    },
    guarded_event: {
      id: 'guarded_event',
      label: 'Safety / Pain Guarded Event',
      assisted_ref: 0.690,
      sts: {
        score: 0.285,
        byte_val: 73,
        summary: 'tier=Needs Adjustment | safety_gate=TRIGGERED | pain_guard=ACTIVE'
      },
      free_gait: {
        score: 0.312,
        byte_val: 80,
        summary: 'tier=Needs Adjustment | safety_gate=TRIGGERED | speed=0.38 m/s'
      }
    }
  };

  var D64_MANIFEST = {
    imageName: 'ZOE_AUTONOMY64.D64',
    diskName: 'SWELLMARK AM-1',
    diskId: '64',
    dosFormat: '2A',
    totalBytes: 174848,
    tracks: 35,
    totalSectors: 683,
    files: [
      { name: 'AUTOCON64', type_name: 'PRG', file_type: 130, start_track: 17, start_sector: 0, sector_count: 9, byte_size: 2036 },
      { name: 'AUTOSMALL', type_name: 'PRG', file_type: 130, start_track: 17, start_sector: 6, sector_count: 6, byte_size: 1499 },
      { name: 'AUTO8FULL', type_name: 'PRG', file_type: 130, start_track: 17, start_sector: 3, sector_count: 8, byte_size: 1993 },
      { name: 'AUTO8ASM', type_name: 'PRG', file_type: 130, start_track: 19, start_sector: 1, sector_count: 2, byte_size: 504 },
      { name: 'PTEST.P8', type_name: 'USR', file_type: 131, start_track: 19, start_sector: 2, sector_count: 1, byte_size: 12 },
      { name: 'KNEEW3D2.P8', type_name: 'USR', file_type: 131, start_track: 19, start_sector: 12, sector_count: 1, byte_size: 200 },
      { name: 'STSW3D2.P8', type_name: 'USR', file_type: 131, start_track: 19, start_sector: 3, sector_count: 1, byte_size: 40 },
      { name: 'SUBJ07W3.SEQ', type_name: 'SEQ', file_type: 129, start_track: 19, start_sector: 13, sector_count: 2, byte_size: 439 }
    ]
  };

  var SERIAL_STREAM_FRAMES = [
    'KNEE 0.64 0.21 0.61',
    'KNEE 0.72 0.25 0.76',
    'STS 0.88 0.15 0.90',
    'GAIT 0.86 0.22 0.88',
    'KNEE 0.81 0.18 0.85',
    'AUTO 0.92 0.12 0.94'
  ];

  global.ZoeC64Presets = {
    PTEST_P8_BYTES: PTEST_P8_BYTES,
    KNEEW3D2_P8_BYTES: KNEEW3D2_P8_BYTES,
    STSW3D2_P8_BYTES: STSW3D2_P8_BYTES,
    SUBJ07W3_SEQ_TEXT: SUBJ07W3_SEQ_TEXT,
    P8_PRESETS: P8_PRESETS,
    DOCK_SCENARIOS: DOCK_SCENARIOS,
    D64_MANIFEST: D64_MANIFEST,
    SERIAL_STREAM_FRAMES: SERIAL_STREAM_FRAMES
  };
})(window);
