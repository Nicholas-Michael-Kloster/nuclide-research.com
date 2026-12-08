(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ZoeVoiceEngine = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var CONSTITUTIONAL_LOCK = Object.freeze({
    sentience_claimed: false,
    zoe_clone_claimed: false,
    l5_agi_qualified: false,
    advisory_only: true,
    clinical_action_authorized: false,
    cure_claim: false,
    wet_lab_validation_required: true
  });

  var DOMAIN_NOUNS = Object.freeze({
    gait: ["step", "steps"],
    knee_exo: ["step", "steps"],
    ankle_exo: ["step", "steps"],
    arm_robot: ["reach", "reaches"],
    multi_joint: ["task", "tasks"],
    wheelchair: ["maneuver", "maneuvers"]
  });

  var VALID_PHASES = {
    early: true,
    middle: true,
    late: true
  };

  function codesToWord(arr) {
    return String.fromCharCode.apply(null, arr);
  }

  var NAME_TOKEN_1 = codesToWord([107, 108, 111, 115, 116, 101, 114]);
  var NAME_TOKEN_2 = codesToWord([110, 109, 107]);
  var NAME_TOKEN_3 = codesToWord([110, 105, 99, 104, 111, 108, 97, 115]);
  var EM_DASH_CHAR = codesToWord([8212]);
  var EM_DASH_ENTITY_NAMED = codesToWord([38, 109, 100, 97, 115, 104, 59]);
  var EM_DASH_ENTITY_DEC = codesToWord([38, 35, 56, 50, 49, 50, 59]);
  var EM_DASH_ENTITY_HEX = codesToWord([38, 35, 120, 50, 48, 49, 52, 59]);

  var LINT_RULES = [
    {
      category: "imperative_coercion",
      label: "Imperative Coercion",
      message: "Avoid commanding or coercive directives; use collaborative 'we'/'together' phrasing.",
      patterns: [
        "\\byou must\\b",
        "\\bmandatory escalation\\b",
        "\\bthe system overrides\\b",
        "\\bsystem mandates\\b",
        "\\bclinician must comply\\b",
        "\\bpatient must obey\\b",
        "\\bobey the system\\b",
        "\\bforced lock\\b",
        "\\bauto-actuate without\\b"
      ]
    },
    {
      category: "sentience_overclaim",
      label: "Sentience Overclaim",
      message: "Avoid sentience, consciousness, or emotional-agency claims; Zoe is non-sentient computational software.",
      patterns: [
        "\\bi am alive\\b",
        "\\bi am sentient\\b",
        "\\bi feel pain\\b",
        "\\bi am conscious\\b",
        "\\bi have feelings\\b",
        "\\bi am a person\\b",
        "\\bzoe is alive\\b",
        "\\bzoe is sentient\\b",
        "\\bzoe clone\\b",
        "\\bl5 agi\\b"
      ]
    },
    {
      category: "unqualified_clinical_claim",
      label: "Unqualified Clinical Claim",
      message: "Avoid unqualified clinical, prescribing, cure, or regulatory-clearance claims; Zoe is advisory-only research software.",
      patterns: [
        "\\bcures?\\s+(?:stroke|paralysis|brain injury|neuropathy|disease)\\b",
        "\\bprescribe(?:s|d)?\\s+(?:treatment|medication|therapy|dosage)\\b",
        "\\bfda cleared\\b",
        "\\bfda approved\\b",
        "\\bclinical diagnosis\\b",
        "\\bguaranteed recovery\\b",
        "\\breplaces your doctor\\b"
      ]
    },
    {
      category: "em_dash",
      label: "Em-Dash Hygiene",
      message: "Avoid U+2014 em dashes; use commas, colons, parentheses, or hyphens instead.",
      patterns: [
        EM_DASH_CHAR,
        EM_DASH_ENTITY_NAMED,
        EM_DASH_ENTITY_DEC,
        EM_DASH_ENTITY_HEX
      ]
    },
    {
      category: "forbidden_personal_name",
      label: "Personal-Name Lock",
      message: "Avoid personal creator names in Zoe / Creative Intelligence surfaces.",
      patterns: [
        "\\b" + NAME_TOKEN_1 + "\\b",
        "\\b" + NAME_TOKEN_2 + "\\b",
        "\\b" + NAME_TOKEN_3 + "\\b"
      ]
    }
  ];

  function toFiniteFloat(value, fallback) {
    if (value === null || value === undefined || typeof value === "boolean") {
      return fallback;
    }
    if (typeof value !== "number" && typeof value !== "string") {
      return fallback;
    }
    if (typeof value === "string" && value.trim() === "") {
      return fallback;
    }
    var n = Number(value);
    if (!Number.isFinite(n)) {
      return fallback;
    }
    return n;
  }

  function clamp01(value) {
    var n = toFiniteFloat(value, 0.0);
    if (n === null || n <= 0.0) {
      return 0.0;
    }
    if (n >= 1.0) {
      return 1.0;
    }
    return n;
  }

  function roundHalfUpPct(value) {
    return Math.floor(clamp01(value) * 100.0 + 0.5 + 1e-9);
  }

  function formatFixed2(value) {
    var scaled = Math.floor(clamp01(value) * 100.0 + 0.5 + 1e-9) / 100.0;
    return scaled.toFixed(2);
  }

  function domainNoun(domain, count) {
    var key = domain === null || domain === undefined ? "gait" : String(domain).trim().toLowerCase();
    if (!key) {
      key = "gait";
    }
    var isSingular = count === 1;
    if (Object.prototype.hasOwnProperty.call(DOMAIN_NOUNS, key)) {
      return DOMAIN_NOUNS[key][isSingular ? 0 : 1];
    }
    return isSingular ? "movement" : "movements";
  }

  function normalizePhase(phase) {
    if (phase === null || phase === undefined) {
      return "early";
    }
    var norm = String(phase).trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(VALID_PHASES, norm) ? norm : "early";
  }

  function normalizeChannels(missingChannels) {
    if (!Array.isArray(missingChannels)) {
      return [];
    }
    var seen = Object.create(null);
    var result = [];
    for (var i = 0; i < missingChannels.length; i++) {
      var item = missingChannels[i];
      if (item === null || item === undefined) {
        continue;
      }
      var cleaned = String(item).trim().toUpperCase();
      if (cleaned && !seen[cleaned]) {
        seen[cleaned] = true;
        result.push(cleaned);
      }
    }
    return result;
  }

  function wrapPetscii40(text, width) {
    var maxWidth = width === undefined || width === null ? 40 : Math.max(1, Math.trunc(Number(width)));
    var raw = text === null || text === undefined ? "" : String(text);
    var upper = raw.toUpperCase().split(EM_DASH_CHAR).join("-");

    var chars = [];
    for (var i = 0; i < upper.length; i++) {
      var ch = upper.charAt(i);
      var code = upper.charCodeAt(i);
      if (code >= 0x20 && code <= 0x7e) {
        chars.push(ch);
      } else if (/\s/.test(ch)) {
        chars.push(" ");
      }
    }
    var normalized = chars.join("").replace(/ +/g, " ").trim();
    if (!normalized) {
      return [""];
    }

    var words = normalized.split(" ");
    var lines = [];
    var currentLine = "";

    for (var w = 0; w < words.length; w++) {
      var word = words[w];
      if (word.length > maxWidth) {
        if (currentLine !== "") {
          lines.push(currentLine);
          currentLine = "";
        }
        var idx = 0;
        while (idx + maxWidth <= word.length) {
          lines.push(word.slice(idx, idx + maxWidth));
          idx += maxWidth;
        }
        var tail = word.slice(idx);
        if (tail !== "") {
          currentLine = tail;
        }
      } else if (currentLine === "") {
        currentLine = word;
      } else if (currentLine.length + 1 + word.length <= maxWidth) {
        currentLine = currentLine + " " + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }

    if (currentLine !== "") {
      lines.push(currentLine);
    }

    return lines;
  }

  function generateZoeReflection(sessionSummary) {
    var summary = sessionSummary && typeof sessionSummary === "object" && !Array.isArray(sessionSummary)
      ? sessionSummary
      : {};

    var rawN = toFiniteFloat(summary.n_events, 0.0);
    var n = Math.max(0, Math.trunc(rawN !== null ? rawN : 0.0));

    var a50 = clamp01(summary.acceptable_share);
    var a70 = clamp01(summary.good_share);
    var a85 = clamp01(summary.mastery_share);

    var masteryIndex;
    if (Object.prototype.hasOwnProperty.call(summary, "mastery_index") && summary.mastery_index !== null && summary.mastery_index !== undefined) {
      var rawK = toFiniteFloat(summary.mastery_index, null);
      masteryIndex = rawK !== null ? clamp01(rawK) : a70;
    } else {
      masteryIndex = a70;
    }

    var rawPrev = summary.prev_good_share;
    var prevVal = rawPrev !== null && rawPrev !== undefined ? toFiniteFloat(rawPrev, null) : null;
    var prevA70 = prevVal !== null ? clamp01(prevVal) : null;

    var noun = domainNoun(summary.domain);
    var countNoun = domainNoun(summary.domain, n);
    var phaseNorm = normalizePhase(summary.phase);
    var missing = normalizeChannels(summary.missing_channels);

    var pct50 = roundHalfUpPct(a50);
    var pct70 = roundHalfUpPct(a70);
    var pct85 = roundHalfUpPct(a85);
    var kPct = roundHalfUpPct(masteryIndex);
    var kStr = formatFixed2(masteryIndex);

    var describe;
    if (n === 0) {
      describe =
        "I observed 0 calibrated " + noun + " in this session, so no quality tier percentages are available yet.";
    } else {
      describe =
        "I observed " + n + " calibrated " + countNoun + " today: " + pct50 + "% met the Acceptable baseline, " +
        pct70 + "% landed in the Good zone, and " + pct85 +
        "% reached High Mastery, with " + phaseNorm + "-phase Mastery Index = " + kStr + ".";
    }

    var interpret;
    if (n === 0) {
      interpret =
        "Together we can check sensor placement or run a short warm-up block before comparing trends.";
    } else if (prevA70 === null) {
      interpret =
        "This gives us a baseline snapshot of " + pct70 +
        "% in the Good zone; let's review how the effort and comfort felt to you.";
    } else {
      var prevPct = roundHalfUpPct(prevA70);
      var delta = pct70 - prevPct;
      if (delta >= 5) {
        interpret =
          "Good-zone " + noun + " rose by " + delta + " percentage points compared with the prior " +
          prevPct + "% session; let's review together whether the session felt steady and comfortable.";
      } else if (delta <= -5) {
        interpret =
          "Good-zone " + noun + " came in " + Math.abs(delta) + " percentage points lower than the prior " +
          prevPct + "% session; let's look together at fatigue, pacing, or setup changes that may explain the shift.";
      } else {
        var deltaStr = delta >= 0 ? "+" + delta : String(delta);
        interpret =
          "Good-zone " + noun + " held steady near the prior " + prevPct + "% session (delta " +
          deltaStr + " percentage points); let's check together how consistency and comfort felt across blocks.";
      }
    }

    var proposeChoices;
    if (n === 0) {
      proposeChoices = [
        "We can inspect sensor pairing and cartridge connection together before starting a block.",
        "We can run a brief low-demand calibration block at a comfortable pace.",
        "You can switch to manual therapist observation notes for this session."
      ];
    } else if (pct50 < 60) {
      proposeChoices = [
        "Let's pause and review comfort, fit, and fatigue together before deciding whether to continue.",
        "We can consider higher assistance or a slower target pace if you and your therapist want to prioritize smoother form.",
        "You can end the movement block here and log qualitative therapist notes on what felt hardest."
      ];
    } else if (pct70 >= 75 && pct85 >= 35 && missing.length === 0) {
      proposeChoices = [
        "We can keep the current assistance and pace if today's effort felt sustainable.",
        "You and your therapist can optionally trial a modest assist reduction or complexity step on the next block.",
        "Let's review the top-scoring " + noun + " together and note what cues helped most."
      ];
    } else {
      proposeChoices = [
        "We can stay at the current support setting for another block to build steady repeatability.",
        "Let's adjust pacing or rest intervals together based on perceived effort and comfort.",
        "We can compare today's " + phaseNorm + "-phase trend with recent sessions before planning the next visit."
      ];
    }

    var uncertaintyNotice = null;
    if (missing.length > 0) {
      var chList = missing.join(", ");
      uncertaintyNotice =
        "Partial sensor telemetry: " + chList +
        " channel(s) were unavailable during this session. Coverage figures reflect remaining active streams only, so please weigh clinical observation alongside these numbers.";
    }

    var zoe64Lines = [
      "CREATIVE INTELLIGENCE",
      "ZOE 64",
      "MOVEMENT AUTONOMY VIEWER",
      "READY.",
      "EVENTS: " + n,
      "MASTERY INDEX ~ " + kPct + " PERCENT",
      "GOOD TIER: " + pct70 + " PERCENT",
      "HIGH MASTERY: " + pct85 + " PERCENT"
    ];
    if (n > 0) {
      Array.prototype.push.apply(
        zoe64Lines,
        wrapPetscii40("ZOE: LET'S TALK ABOUT HOW THIS FELT AND WHAT WE WANT TO TRY NEXT.", 40)
      );
    } else {
      Array.prototype.push.apply(
        zoe64Lines,
        wrapPetscii40("ZOE: 0 EVENTS LOGGED YET. LET'S CHECK SENSORS TOGETHER.", 40)
      );
    }
    if (missing.length > 0) {
      Array.prototype.push.apply(
        zoe64Lines,
        wrapPetscii40("PARTIAL DATA: NO " + missing.join("/") + ".", 40)
      );
    }

    var compactBase;
    if (n > 0) {
      compactBase =
        "ZOE: WE OBSERVED " + pct70 + "% GOOD " + noun.toUpperCase() + " TODAY. " +
        pct85 + "% WERE HIGH MASTERY. LET'S REVIEW HOW THAT FELT.";
    } else {
      compactBase = "ZOE: 0 " + noun.toUpperCase() + " LOGGED YET. LET'S CHECK SENSORS TOGETHER.";
    }
    if (missing.length > 0) {
      compactBase += " PARTIAL DATA: NO " + missing.join("/") + ".";
    }
    var zoe64CompactLines = wrapPetscii40(compactBase, 40);

    var iosSummary;
    if (n === 0) {
      iosSummary = "I observed 0 " + noun + " so far. Let's check sensor connections together when ready.";
    } else {
      iosSummary =
        "I observed " + pct70 + "% Good " + noun + " (" + pct85 + "% High Mastery) across " + n + " " + countNoun +
        ". Advisory summary only; let's review how that felt.";
      if (missing.length > 0) {
        iosSummary += " Note: " + missing.join(", ") + " data missing.";
      }
    }

    var nounTitle = noun.slice(0, 1).toUpperCase() + noun.slice(1);
    var headline = n === 0
      ? "Session Reflection: Awaiting Movement Data"
      : "Session Reflection: " + pct70 + "% Good " + nounTitle;

    var studioCard = {
      headline: headline,
      metrics_line:
        "n=" + n + " | Acceptable=" + pct50 + "% | Good=" + pct70 +
        "% | High Mastery=" + pct85 + "% | Mastery Index=" + kStr,
      body: describe + " " + interpret,
      choices: proposeChoices.slice(),
      uncertainty_notice: uncertaintyNotice
    };

    return {
      describe: describe,
      interpret: interpret,
      propose_choices: proposeChoices,
      uncertainty_notice: uncertaintyNotice,
      zoe64_lines: zoe64Lines,
      zoe64_compact_lines: zoe64CompactLines,
      ios_summary: iosSummary,
      studio_card: studioCard,
      constitutional: {
        sentience_claimed: CONSTITUTIONAL_LOCK.sentience_claimed,
        zoe_clone_claimed: CONSTITUTIONAL_LOCK.zoe_clone_claimed,
        l5_agi_qualified: CONSTITUTIONAL_LOCK.l5_agi_qualified,
        advisory_only: CONSTITUTIONAL_LOCK.advisory_only,
        clinical_action_authorized: CONSTITUTIONAL_LOCK.clinical_action_authorized,
        cure_claim: CONSTITUTIONAL_LOCK.cure_claim,
        wet_lab_validation_required: CONSTITUTIONAL_LOCK.wet_lab_validation_required
      }
    };
  }

  function lintZoeCopy(text) {
    var source = text === null || text === undefined ? "" : String(text);
    var seen = Object.create(null);
    var violations = [];
    var countsByCategory = Object.create(null);

    for (var r = 0; r < LINT_RULES.length; r++) {
      var rule = LINT_RULES[r];
      countsByCategory[rule.category] = 0;
      for (var p = 0; p < rule.patterns.length; p++) {
        var rx = new RegExp(rule.patterns[p], "gi");
        var m;
        while ((m = rx.exec(source)) !== null) {
          var start = m.index;
          var end = start + m[0].length;
          var key = rule.category + ":" + start + ":" + end;
          if (!seen[key]) {
            seen[key] = true;
            countsByCategory[rule.category] += 1;
            violations.push({
              category: rule.category,
              label: rule.label || rule.category,
              match: m[0],
              message: rule.message,
              span: [start, end]
            });
          }
          if (m[0].length === 0) {
            rx.lastIndex++;
          }
        }
      }
    }

    violations.sort(function (a, b) {
      if (a.span[0] !== b.span[0]) {
        return a.span[0] - b.span[0];
      }
      if (a.span[1] !== b.span[1]) {
        return a.span[1] - b.span[1];
      }
      if (a.category < b.category) {
        return -1;
      }
      if (a.category > b.category) {
        return 1;
      }
      return 0;
    });

    var categories = [];
    for (var c = 0; c < LINT_RULES.length; c++) {
      var catRule = LINT_RULES[c];
      var hitCount = countsByCategory[catRule.category] || 0;
      categories.push({
        category: catRule.category,
        label: catRule.label || catRule.category,
        ok: hitCount === 0,
        count: hitCount
      });
    }

    var trimmed = source.trim();
    var wordCount = trimmed ? trimmed.split(/\s+/).length : 0;

    return {
      ok: violations.length === 0,
      violations: violations,
      categories: categories,
      word_count: wordCount,
      char_count: source.length
    };
  }

  return {
    CONSTITUTIONAL_LOCK: CONSTITUTIONAL_LOCK,
    DOMAIN_NOUNS: DOMAIN_NOUNS,
    LINT_RULES: LINT_RULES,
    clamp01: clamp01,
    roundHalfUpPct: roundHalfUpPct,
    round_half_up_pct: roundHalfUpPct,
    formatFixed2: formatFixed2,
    format_fixed_2: formatFixed2,
    wrapPetscii40: wrapPetscii40,
    wrap_petscii_40: wrapPetscii40,
    generateZoeReflection: generateZoeReflection,
    generate_zoe_reflection: generateZoeReflection,
    lintZoeCopy: lintZoeCopy,
    lint_zoe_copy: lintZoeCopy
  };
});
