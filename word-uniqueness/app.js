/* Word Uniqueness Calculator Standalone Application (Strict CSP, Zero innerHTML, IP-Lock Safe) */
(function () {
  "use strict";

  var STOP_WORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "been", "but", "by", "can", "could",
    "did", "do", "does", "for", "from", "had", "has", "have", "he", "her", "here",
    "him", "his", "how", "i", "if", "in", "into", "is", "it", "its", "me", "my",
    "no", "not", "of", "on", "one", "or", "our", "out", "she", "so", "some", "than",
    "that", "the", "their", "them", "then", "there", "these", "they", "this", "to",
    "up", "us", "was", "we", "were", "what", "when", "where", "which", "who", "will",
    "with", "would", "you", "your"
  ]);

  var FILLER_NUDGES = {
    very: "Replace 'very' with an exact measurement, temperature, color, or weight.",
    really: "Cut 'really' and name the concrete detail that proves the claim.",
    things: "Replace 'things' with the specific object in the room.",
    stuff: "Swap 'stuff' for two concrete nouns.",
    nice: "State how it looked, sounded, or caught the light.",
    good: "Name the observable action or detail.",
    bad: "Name the exact failure or physical tension.",
    just: "Read the line aloud without 'just' to test the cadence."
  };

  var PROMPTS = [
    {
      title: "Late-Night Diner Window (cold mug / wet asphalt / unfolded map)",
      body: "Write five unedited lines without pressing backspace: what is visible in the glass right now?"
    },
    {
      title: "Rail Crossing at Dusk (rusted signal / gravel shoulder / distant horn)",
      body: "Describe waiting at the crossing using concrete nouns and active verbs."
    },
    {
      title: "Coat Pocket Inventory (brass key / folded receipt / winter wind)",
      body: "Pick the smallest object in an old coat pocket and trace where it came from."
    },
    {
      title: "Notebook Table After Rain (cedar desk / graphite smudge / open window)",
      body: "Write six short lines varying indentation to mark each breath pause."
    }
  ];

  var PRESETS = {
    diner: [
      "Rain on the diner window past midnight,",
      "    coffee cooling beside an unfolded map,",
      "    neon humming like a tired transformer,",
      "        nobody asking the highway for permission,",
      "        only wet gravel,",
      "        silver headlights,",
      "            and a pocket full of brass keys."
    ].join("\n"),
    porch: [
      "The wooden fence leans toward tall sunflowers,",
      "clover cool beneath bare feet on the steps,",
      "a glass jar of fireflies glowing beside the screen door,",
      "while evening wind turns the pages of an open notebook."
    ].join("\n"),
    book1_p1: [
      "How many floors can you see,",
      "sleeping eternally next to her,",
      "a family glow yard,",
      "taste the silver pen,",
      "my white room,",
      "knows brother,",
      "hold your nose close,",
      "no teeth learn to steal,",
      "ive learn to forget,",
      "the common boy,",
      "failing heart me,",
      "Complicated and brave wisdom,",
      "a room,",
      "destroyed by wisdom,",
      "all you know,",
      "the quiet room,",
      "behave,",
      "conform,",
      "learn to feel,",
      "reach the lonely high,",
      "the urge of me,",
      "is glorious,",
      "held down by the throat,",
      "swallowing the brown liquor,",
      "until I hear a sound,",
      "youre sick,",
      "unbearable eyes,",
      "you live as you wish,",
      "hands trembling,",
      "dead pulling,",
      "like smoke on the lip,",
      "you fall in love only to expect what you fear,",
      "farming cold,",
      "icy skin,",
      "empty clock,",
      "a wooden room,",
      "a grassy breath."
    ].join("\n"),
    autopilot: "It was a really very good day and we did nice things and really good stuff and everything was very nice and really good things happened."
  };

  var BRAILLE_BITS = [[1, 8], [2, 16], [4, 32], [64, 128]];

  function countSyllables(word) {
    var clean = word.replace(/[^a-z]/g, "");
    if (clean.length <= 3) return 1;
    var groups = clean.match(/[aeiouy]+/g);
    var count = groups ? groups.length : 1;
    if (clean.endsWith("e") && !clean.endsWith("le") && count > 1) count -= 1;
    return Math.max(1, count);
  }

  function phoneticTexture(word, prevWord) {
    var clean = word.replace(/[^a-z]/g, "");
    if (!clean.length) return 0;
    var son = 0, fric = 0, vow = 0;
    for (var i = 0; i < clean.length; i += 1) {
      var ch = clean.charAt(i);
      if ("lmnrwy".indexOf(ch) !== -1) son += 1;
      if ("fvszh".indexOf(ch) !== -1) fric += 1;
      if ("aeiouy".indexOf(ch) !== -1) vow += 1;
    }
    var allit = (prevWord && prevWord.charAt(0) === clean.charAt(0) && clean.length > 2) ? 0.22 : 0;
    return Math.min(1, 0.62 * (son / clean.length) + 0.34 * (fric / clean.length) + 0.28 * (vow / clean.length) + allit);
  }

  function renderBraille(curve) {
    if (!curve.length) return "";
    var cols = 24, rowsCells = 3, wPx = cols * 2, hPx = rowsCells * 4, maxVal = 0.01;
    for (var i = 0; i < curve.length; i += 1) {
      if (curve[i] > maxVal) maxVal = curve[i];
    }
    var rows = [];
    for (var cy = 0; cy < hPx; cy += 4) {
      var line = "";
      for (var cx = 0; cx < wPx; cx += 2) {
        var mask = 0;
        for (var dy = 0; dy < 4; dy += 1) {
          for (var dx = 0; dx < 2; dx += 1) {
            var idx = Math.min(curve.length - 1, Math.floor(((cx + dx) / (wPx - 1)) * (curve.length - 1)));
            var h = curve[idx] / maxVal;
            var dist = Math.abs(((hPx - 1) / 2) - (cy + dy)) / ((hPx - 1) / 2);
            if (dist <= h) mask |= BRAILLE_BITS[dy][dx];
          }
        }
        line += String.fromCharCode(0x2800 + mask);
      }
      rows.push(line);
    }
    return rows.join("\n");
  }

  function analyzeText(rawText) {
    var lines = String(rawText || "").split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    var tokens = [];
    lines.forEach(function (ln, li) {
      var found = ln.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?/g) || [];
      var indent = ln.length - ln.trimStart().length;
      found.forEach(function (w) {
        tokens.push({ raw: w, norm: w.toLowerCase(), line: li, indent: indent });
      });
    });

    var total = tokens.length;
    if (total === 0) {
      return {
        score: 0, rawScore: 0, confPct: 0, gate: "Empty Input",
        verdict: "Enter or select text to compute uniqueness.",
        breadth: 0, surprise: 0, arc: 0, voice: 0,
        wordCount: 0, uniqueTypes: 0, ttr: 0, lineCount: 0, wordsPerLine: 0,
        indentTiers: 0, pairCollision: 0, novelSecondHalfPct: 0,
        tokens: [], suggestions: [{ title: "No words entered", body: "Choose an example above, load a prompt, or paste any draft." }],
        braille: ""
      };
    }

    var counts = new Map();
    tokens.forEach(function (t) { counts.set(t.norm, (counts.get(t.norm) || 0) + 1); });
    var uniqueTypes = counts.size;
    var probs = Array.from(counts.values()).map(function (c) { return c / total; }).sort(function (a, b) { return b - a; });

    var pairNum = 0;
    counts.forEach(function (c) { pairNum += c * (c - 1); });
    var pairCollision = total > 1 ? (pairNum / (total * (total - 1))) : 0;

    var tMin = 18;
    var conf = total < tMin ? (total / (total + tMin)) : Math.min(1, total / (total + 0.42 * tMin));
    var gate = total < tMin ? "Short Sample" : "Confident Sample";

    var floorShare = Math.max(0.004, Math.min(0.025, 0.85 / Math.max(8, total)));
    var capShare = 0.16;
    var bandSum = 0;
    probs.forEach(function (p) { bandSum += Math.max(0, Math.min(p, capShare) - floorShare); });
    var nRef = Math.max(4, Math.min(32, total));
    var refSum = Math.max(0.000001, nRef * Math.max(0, Math.min(1 / nRef, capShare) - floorShare));

    var maxContentShare = 0;
    counts.forEach(function (c, w) {
      if (!STOP_WORDS.has(w) && w.length > 2) {
        var sh = c / total;
        if (sh > maxContentShare) maxContentShare = sh;
      }
    });
    var repPenalty = (total >= 10 && maxContentShare > 0.12) ? Math.min(0.5, (maxContentShare - 0.12) * 2.4) : 0;
    var breadthNorm = Math.max(0, Math.min(1, (bandSum / refSum) * (1 - repPenalty)));

    var seen = new Map();
    var sparkSum = 0, voiceSum = 0;
    var annotated = [];
    var suggestionsMap = new Map();

    tokens.forEach(function (t, idx) {
      var prevOcc = seen.get(t.norm) || 0;
      seen.set(t.norm, prevOcc + 1);
      var prevNorm = idx > 0 ? tokens[idx - 1].norm : "";
      var snd = phoneticTexture(t.norm, prevNorm);
      voiceSum += snd;

      var kind = "bridge", tip = "";
      if (Object.prototype.hasOwnProperty.call(FILLER_NUDGES, t.norm)) {
        kind = "echo";
        tip = FILLER_NUDGES[t.norm];
        suggestionsMap.set(t.norm, tip);
        sparkSum += 0.12;
      } else if (!STOP_WORDS.has(t.norm) && prevOcc >= 2) {
        kind = "echo";
        tip = "'" + t.raw + "' appears " + counts.get(t.norm) + " times. Keep if deliberate, or replace one repetition with a specific noun or verb.";
        suggestionsMap.set(t.norm, tip);
        sparkSum += 0.22;
      } else if (!STOP_WORDS.has(t.norm) && t.norm.length >= 4 && prevOcc === 0) {
        var rich = Math.min(1, (t.norm.length + countSyllables(t.norm)) / 10.5);
        var bell = (4 * rich * (1.35 - rich)) / (1.35 * 1.35);
        sparkSum += Math.max(0.35, Math.min(1, bell + 0.18 * snd));
        if (rich >= 0.52 || snd >= 0.52) kind = "spark";
      } else {
        sparkSum += 0.48;
      }
      annotated.push({ raw: t.raw, kind: kind, tip: tip });
    });

    var surpriseNorm = Math.max(0, Math.min(1, (sparkSum / total - 0.25) / 0.52));

    var arcNorm = 0.6, novelRatio = 0.5;
    if (total >= 8) {
      var mid = Math.floor(total / 2);
      var firstHalf = new Set(tokens.slice(0, mid).map(function (x) { return x.norm; }));
      var secondHalf = new Set(tokens.slice(mid).map(function (x) { return x.norm; }));
      var novelCount = 0;
      secondHalf.forEach(function (w) { if (!firstHalf.has(w)) novelCount += 1; });
      novelRatio = novelCount / Math.max(1, secondHalf.size);
      arcNorm = Math.max(0.15, Math.min(1, 0.35 + 0.68 * novelRatio));
    }

    var indentSet = new Set(lines.map(function (l) { return Math.floor((l.length - l.trimStart().length) / 2); }));
    var cadenceBonus = (lines.length >= 3 ? 0.12 : 0) + (indentSet.size >= 2 ? 0.08 : 0);
    var voiceNorm = Math.max(0, Math.min(1, (voiceSum / total) / 0.42 + cadenceBonus));

    var rawQuality = 0.30 * breadthNorm + 0.30 * surpriseNorm + 0.20 * arcNorm + 0.20 * voiceNorm;
    var score = Math.round(100 * conf * rawQuality);
    var rawScore = Math.round(100 * rawQuality);

    var verdict = "High Uniqueness - above the Books I-XV first-draft mean (65.31)";
    if (gate === "Short Sample") {
      verdict = "Short sample (" + total + " words) - add " + (tMin - total) + " more words for full confidence.";
    } else if (score < 45) {
      verdict = "High repetition - replace filler modifiers with concrete nouns and verbs.";
    } else if (score < 65) {
      verdict = "Moderate uniqueness - within standard conversational range.";
    }

    var suggestions = [];
    suggestionsMap.forEach(function (body, word) {
      if (suggestions.length < 3) {
        suggestions.push({ title: "Revision note: '" + word + "'", body: body });
      }
    });
    if (!suggestions.length) {
      suggestions.push({
        title: "No filler modifiers detected",
        body: "Zero flagged filler words. Second half introduces " + Math.round(novelRatio * 100) + "% new vocabulary."
      });
    }

    var curve = [];
    for (var step = 0; step < 24; step += 1) {
      var thr = 0.004 + (step / 23) * 0.16;
      var active = 0;
      probs.forEach(function (p) { if (p > thr) active += 1; });
      curve.push(active);
    }

    return {
      score: score,
      rawScore: rawScore,
      confPct: Math.round(conf * 100),
      gate: gate,
      verdict: verdict,
      breadth: Math.round(breadthNorm * 100),
      surprise: Math.round(surpriseNorm * 100),
      arc: Math.round(arcNorm * 100),
      voice: Math.round(voiceNorm * 100),
      wordCount: total,
      uniqueTypes: uniqueTypes,
      ttr: (uniqueTypes / total),
      lineCount: lines.length,
      wordsPerLine: lines.length ? (total / lines.length) : 0,
      indentTiers: indentSet.size,
      pairCollision: pairCollision,
      novelSecondHalfPct: Math.round(novelRatio * 100),
      tokens: annotated,
      suggestions: suggestions,
      braille: renderBraille(curve)
    };
  }

  function clearChildren(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function boot() {
    var input = document.getElementById("wuInput");
    if (!input) return;

    var curMode = "detailed";
    var lastReport = null;
    var promptIdx = 0;
    var flowTimer = null;
    var flowSec = 0;

    var modeBtns = document.querySelectorAll("[data-wu-mode]");
    var tokenPanel = document.getElementById("wuTokenPanel");
    var braillePanel = document.getElementById("wuBraillePanel");
    var metricsPanel = document.getElementById("wuMetricsPanel");

    function applyMode(mode) {
      curMode = mode;
      modeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-wu-mode") === mode ? "true" : "false");
      });
      if (tokenPanel) tokenPanel.hidden = (mode === "simple");
      if (braillePanel) braillePanel.hidden = (mode === "simple");
      if (metricsPanel) metricsPanel.hidden = (mode !== "metrics");
    }

    function updateRadar(rep) {
      var poly = document.getElementById("wuRadarPoly");
      if (!poly) return;
      var cx = 66, cy = 66, maxR = 52;
      var topY = cy - Math.max(8, (rep.breadth / 100) * maxR);
      var rightX = cx + Math.max(8, (rep.surprise / 100) * maxR);
      var botY = cy + Math.max(8, (rep.arc / 100) * maxR);
      var leftX = cx - Math.max(8, (rep.voice / 100) * maxR);
      poly.setAttribute("points", [
        cx + "," + topY.toFixed(1),
        rightX.toFixed(1) + "," + cy,
        cx + "," + botY.toFixed(1),
        leftX.toFixed(1) + "," + cy
      ].join(" "));
    }

    function setBar(rectId, valId, val) {
      var vEl = document.getElementById(valId);
      if (vEl) vEl.textContent = val + " / 100";
      var rEl = document.getElementById(rectId);
      if (rEl) rEl.setAttribute("width", String(Math.max(0, Math.min(100, val))));
    }

    function render() {
      var rep = analyzeText(input.value);
      lastReport = rep;
      document.getElementById("wuGateBadge").textContent =
        rep.wordCount === 0 ? "Empty Input" : (rep.gate + " (" + rep.confPct + "% confidence)");
      document.getElementById("wuScoreOut").textContent = String(rep.score);
      document.getElementById("wuVerdictOut").textContent = rep.verdict;

      setBar("wuBreadthRect", "wuBreadthVal", rep.breadth);
      setBar("wuSurpriseRect", "wuSurpriseVal", rep.surprise);
      setBar("wuArcRect", "wuArcVal", rep.arc);
      setBar("wuVoiceRect", "wuVoiceVal", rep.voice);
      updateRadar(rep);

      var cloud = document.getElementById("wuTokenCloud");
      clearChildren(cloud);
      rep.tokens.slice(0, 140).forEach(function (tok) {
        var sp = document.createElement("span");
        sp.className = "wu-tok" + (tok.kind === "spark" ? " wu-tok-spark" : tok.kind === "echo" ? " wu-tok-echo" : "");
        sp.textContent = tok.raw;
        if (tok.tip) sp.title = tok.tip;
        cloud.appendChild(sp);
      });

      var sugBox = document.getElementById("wuSuggestionsList");
      clearChildren(sugBox);
      rep.suggestions.forEach(function (s) {
        var card = document.createElement("div");
        card.className = "wu-sug-card";
        var h4 = document.createElement("h4");
        h4.className = "wu-sug-title";
        h4.textContent = s.title;
        var p = document.createElement("p");
        p.className = "wu-sug-body";
        p.textContent = s.body;
        card.appendChild(h4);
        card.appendChild(p);
        sugBox.appendChild(card);
      });

      document.getElementById("wuBrailleOut").textContent = rep.braille || "(empty)";

      var tbody = document.getElementById("wuMetricsTbody");
      clearChildren(tbody);
      var rows = [
        ["Confidence-Weighted Score", rep.score + " / 100", "65.31 / 100"],
        ["Unweighted Quality Score", rep.rawScore + " / 100", "80.36 / 100"],
        ["Word Count", String(rep.wordCount), "92.15 words/poem (93,904 total)"],
        ["Unique Word Types", String(rep.uniqueTypes), "9,242 corpus types"],
        ["Type-Token Ratio", rep.ttr.toFixed(3), "0.101 (full corpus)"],
        ["Non-Empty Lines", String(rep.lineCount), "23.7 lines/poem"],
        ["Mean Words per Line", rep.wordsPerLine.toFixed(2), "3.89"],
        ["Indentation Tiers", String(rep.indentTiers), "55.2% staggered 2D"],
        ["Second-Half Novel Vocabulary", rep.novelSecondHalfPct + "%", "54.8%"],
        ["Pair Collision Rate", rep.pairCollision.toFixed(4), "0.0184"]
      ];
      var WU_COL_LABELS = ["Metric", "Current Text", "Books I-XV Mean (1,017 Poems)"];
      rows.forEach(function (r) {
        var tr = document.createElement("tr");
        r.forEach(function (cell, colIdx) {
          var td = document.createElement("td");
          td.setAttribute("data-label", WU_COL_LABELS[colIdx] || "");
          td.textContent = cell;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    }

    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () { applyMode(b.getAttribute("data-wu-mode")); });
    });

    document.querySelectorAll("[data-wu-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-wu-preset");
        input.value = key === "clear" ? "" : (PRESETS[key] || "");
        document.getElementById("wuSourceBadge").textContent = "Compared against Books I-XV first-draft mean (65.31 / 100).";
        render();
      });
    });

    input.addEventListener("input", render);

    document.getElementById("wuPromptBtn").addEventListener("click", function () {
      var pr = PROMPTS[promptIdx % PROMPTS.length];
      promptIdx += 1;
      var box = document.getElementById("wuPromptBox");
      document.getElementById("wuPromptTitle").textContent = pr.title;
      document.getElementById("wuPromptBody").textContent = pr.body;
      box.hidden = false;
    });

    var timerBtn = document.getElementById("wuTimerBtn");
    var timerStatus = document.getElementById("wuTimerStatus");
    input.addEventListener("keydown", function (ev) {
      if (flowTimer && (ev.key === "Backspace" || ev.key === "Delete")) {
        ev.preventDefault();
        timerStatus.textContent = "No-backspace timer active (" + flowSec + "s left) - keep writing forward.";
      }
    });
    timerBtn.addEventListener("click", function () {
      if (flowTimer) {
        clearInterval(flowTimer);
        flowTimer = null;
        timerBtn.setAttribute("aria-pressed", "false");
        timerBtn.textContent = "60s No-Backspace Timer";
        timerStatus.textContent = "Timer stopped.";
        return;
      }
      flowSec = 60;
      timerBtn.setAttribute("aria-pressed", "true");
      timerBtn.textContent = "Stop Timer (60s)";
      timerStatus.textContent = "60s unedited draft timer active.";
      input.focus();
      flowTimer = setInterval(function () {
        flowSec -= 1;
        if (flowSec <= 0) {
          clearInterval(flowTimer);
          flowTimer = null;
          timerBtn.setAttribute("aria-pressed", "false");
          timerBtn.textContent = "60s No-Backspace Timer";
          timerStatus.textContent = "60-second draft complete.";
        } else {
          timerBtn.textContent = "Stop Timer (" + flowSec + "s)";
        }
      }, 1000);
    });

    document.getElementById("wuCopyJsonBtn").addEventListener("click", function () {
      if (!lastReport) return;
      var payload = JSON.stringify({
        contract: "nuclide-word-uniqueness-report/v1",
        score: lastReport.score,
        raw_quality_score: lastReport.rawScore,
        gate: lastReport.gate,
        axes: {
          vocabulary_breadth: lastReport.breadth,
          surprise_balance: lastReport.surprise,
          half_to_half_progression: lastReport.arc,
          line_cadence_and_sound: lastReport.voice
        },
        word_count: lastReport.wordCount,
        unique_types: lastReport.uniqueTypes
      }, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).catch(function () {});
      }
      timerStatus.textContent = "Copied JSON report (" + lastReport.score + "/100).";
    });

    var draftA = document.getElementById("wuDraftA");
    var draftB = document.getElementById("wuDraftB");
    draftA.value = PRESETS.autopilot;
    draftB.value = PRESETS.diner;
    document.getElementById("wuCompareBtn").addEventListener("click", function () {
      var repA = analyzeText(draftA.value);
      var repB = analyzeText(draftB.value);
      var dScore = repB.score - repA.score;
      var sign = dScore >= 0 ? "+" : "";
      document.getElementById("wuCompareSummary").textContent =
        "Draft A: " + repA.score + "/100 vs Draft B: " + repB.score + "/100 (" + sign + dScore +
        " pts | Breadth " + (repB.breadth - repA.breadth >= 0 ? "+" : "") + (repB.breadth - repA.breadth) +
        ", Surprise " + (repB.surprise - repA.surprise >= 0 ? "+" : "") + (repB.surprise - repA.surprise) +
        ", Cadence " + (repB.voice - repA.voice >= 0 ? "+" : "") + (repB.voice - repA.voice) + ").";
    });

    var handedOff = null;
    try {
      handedOff = localStorage.getItem("nuclide_selected_poem_v1");
    } catch (_) {}
    if (handedOff) {
      try {
        var parsed = JSON.parse(handedOff);
        if (parsed && parsed.text) {
          input.value = parsed.text;
          document.getElementById("wuSourceBadge").textContent =
            "Loaded from Collected Poems: " + (parsed.book || "") + " - " + (parsed.title || "");
        }
      } catch (_) {}
    }
    if (!input.value) {
      input.value = PRESETS.diner;
    }
    applyMode("detailed");
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
