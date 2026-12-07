/* Zoe Word Compass: Universal Word Uniqueness & First-Draft Flow Instrument (Zero-CDN, IP-Lock Safe) */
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
    very: "Instead of 'very', name the exact temperature, color, or weight.",
    really: "What small physical detail proves it without needing 'really'?",
    things: "Name one specific object you could hold in your hand.",
    stuff: "Swap 'stuff' for two real items sitting in the room.",
    nice: "How did it sound, smell, or catch the light?",
    good: "What concrete detail made that moment feel alive?",
    bad: "Where in the room or posture did the tension sit?",
    amazing: "Show the single image that made you stop and look.",
    awesome: "What did your eyes or hands notice first?",
    just: "Read the line aloud without 'just' to hear if the beat sharpens."
  };

  var SPARK_PROMPTS = [
    {
      title: "Late-Night Diner Light (cold mug / window rain / unfolded map)",
      body: "Write five fast lines without hitting backspace: what is awake in the room right now?"
    },
    {
      title: "Rain on Warm Asphalt (headlights / puddle mirror / wet sleeve)",
      body: "Describe standing outside after rain using only things you can see, hear, or smell."
    },
    {
      title: "Forgotten Coat Pocket (folded ticket / brass key / autumn wind)",
      body: "Reach into an old coat pocket and tell the story of the smallest object inside."
    },
    {
      title: "Distant Night Train (rusted rail / amber horizon / unwritten note)",
      body: "Write straight from memory without editing: where was that train heading?"
    }
  ];

  var COMPASS_PRESETS = {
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
    autopilot: "It was a really very good day and we did nice things and really good stuff and everything was very nice and really good things happened."
  };

  var BRAILLE_BITS = [
    [1, 8],
    [2, 16],
    [4, 32],
    [64, 128]
  ];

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
    var son = 0;
    var fric = 0;
    var vow = 0;
    for (var i = 0; i < clean.length; i += 1) {
      var ch = clean.charAt(i);
      if ("lmnrwy".indexOf(ch) !== -1) son += 1;
      if ("fvszh".indexOf(ch) !== -1) fric += 1;
      if ("aeiouy".indexOf(ch) !== -1) vow += 1;
    }
    var allit = (prevWord && prevWord.charAt(0) === clean.charAt(0) && clean.length > 2) ? 0.22 : 0;
    return Math.min(1, 0.62 * (son / clean.length) + 0.34 * (fric / clean.length) + 0.28 * (vow / clean.length) + allit);
  }

  function renderBrailleCrest(curve) {
    var cols = 22;
    var rowsCells = 3;
    var wPx = cols * 2;
    var hPx = rowsCells * 4;
    var maxVal = 0.01;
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

  function scoreCollection(rawText) {
    var lines = String(rawText || "").split(/\r?\n/).filter(function (l) {
      return l.trim().length > 0;
    });
    var tokens = [];
    lines.forEach(function (ln, li) {
      var found = ln.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?/g) || [];
      found.forEach(function (w) {
        tokens.push({
          raw: w,
          norm: w.toLowerCase(),
          line: li,
          indent: ln.length - ln.trimStart().length
        });
      });
    });

    var total = tokens.length;
    if (total === 0) {
      return {
        score: 0,
        confPct: 0,
        gate: "ABSTAIN_AND_WIDEN",
        verdict: "Blank Canvas - Roll a 3-Word Spark or start typing",
        fresh: 0,
        spark: 0,
        arc: 0,
        voice: 0,
        tokens: [],
        cards: [{ title: "Ready When You Are", body: "Write a few lines straight from memory without worrying about polish." }],
        braille: ""
      };
    }

    var counts = new Map();
    tokens.forEach(function (t) {
      counts.set(t.norm, (counts.get(t.norm) || 0) + 1);
    });
    var probs = Array.from(counts.values()).map(function (c) {
      return c / total;
    }).sort(function (a, b) {
      return b - a;
    });

    var tMin = 18;
    var conf = total < tMin ? (total / (total + tMin)) : Math.min(1, total / (total + 0.42 * tMin));
    var gate = total < tMin ? "ASK_GATHER_MORE_WORDS" : "ANSWER_CONFIDENT_VOICE";

    var floorShare = Math.max(0.004, Math.min(0.025, 0.85 / Math.max(8, total)));
    var capShare = 0.16;
    var bandSum = 0;
    probs.forEach(function (p) {
      bandSum += Math.max(0, Math.min(p, capShare) - floorShare);
    });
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
    var freshNorm = Math.max(0, Math.min(1, (bandSum / refSum) * (1 - repPenalty)));

    var seen = new Map();
    var sparkSum = 0;
    var voiceSum = 0;
    var annotated = [];
    var echoes = new Map();

    tokens.forEach(function (t, idx) {
      var prevOcc = seen.get(t.norm) || 0;
      seen.set(t.norm, prevOcc + 1);
      var prevNorm = idx > 0 ? tokens[idx - 1].norm : "";
      var snd = phoneticTexture(t.norm, prevNorm);
      voiceSum += snd;

      var kind = "bridge";
      var tip = "";
      if (Object.prototype.hasOwnProperty.call(FILLER_NUDGES, t.norm)) {
        kind = "echo";
        tip = FILLER_NUDGES[t.norm];
        echoes.set(t.norm, tip);
        sparkSum += 0.12;
      } else if (!STOP_WORDS.has(t.norm) && prevOcc >= 2) {
        kind = "echo";
        tip = "'" + t.raw + "' repeats " + counts.get(t.norm) + " times. Keep it if intentional, or trade one for a concrete sensory image.";
        echoes.set(t.norm, tip);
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

    var sparkNorm = Math.max(0, Math.min(1, (sparkSum / total - 0.25) / 0.52));

    var arcNorm = 0.6;
    if (total >= 8) {
      var mid = Math.floor(total / 2);
      var firstHalf = new Set(tokens.slice(0, mid).map(function (x) { return x.norm; }));
      var secondHalf = new Set(tokens.slice(mid).map(function (x) { return x.norm; }));
      var novelCount = 0;
      secondHalf.forEach(function (w) {
        if (!firstHalf.has(w)) novelCount += 1;
      });
      var novelRatio = novelCount / Math.max(1, secondHalf.size);
      arcNorm = Math.max(0.15, Math.min(1, 0.35 + 0.68 * novelRatio));
    }

    var indentTiers = new Set(lines.map(function (l) {
      return Math.floor((l.length - l.trimStart().length) / 2);
    }));
    var cadenceBonus = (lines.length >= 3 ? 0.12 : 0) + (indentTiers.size >= 2 ? 0.08 : 0);
    var voiceNorm = Math.max(0, Math.min(1, (voiceSum / total) / 0.42 + cadenceBonus));

    var rawQuality = 0.30 * freshNorm + 0.30 * sparkNorm + 0.20 * arcNorm + 0.20 * voiceNorm;
    var finalScore = Math.round(100 * conf * rawQuality);

    var verdict = "Vivid & Distinct Voice";
    if (gate !== "ANSWER_CONFIDENT_VOICE") verdict = "Early Spark (Add a Few More Words)";
    else if (finalScore >= 76) verdict = "Singular First-Draft Voice";
    else if (finalScore >= 58) verdict = "Vivid & Distinct Voice";
    else if (finalScore >= 40) verdict = "Clear Everyday Voice";
    else verdict = "Heavy Autopilot (Room for Concrete Detail)";

    var cards = [];
    var topSparks = annotated.filter(function (a) { return a.kind === "spark"; }).slice(0, 4).map(function (a) {
      return "'" + a.raw + "'";
    });
    if (topSparks.length) {
      cards.push({
        title: "Brightest Spark Words",
        body: "Your freshest concrete word choices are " + topSparks.join(", ") + "."
      });
    }
    if (echoes.size > 0) {
      var firstPair = echoes.entries().next().value;
      cards.push({
        title: "Sensory Upgrade Question ('" + firstPair[0] + "')",
        body: firstPair[1]
      });
    }
    if (lines.length === 1 && total >= 18) {
      cards.push({
        title: "Give Your Words Breath Breaks",
        body: "Try breaking long prose lines where you naturally pause aloud."
      });
    }
    if (!cards.length) {
      cards.push({
        title: "Balanced Cadence",
        body: "Concrete imagery and sound texture are working cleanly together."
      });
    }

    var cuts = [0.005, 0.01, 0.02, 0.035, 0.05, 0.08, 0.12, 0.16, 0.22];
    var curve = cuts.map(function (c) {
      return probs.filter(function (p) { return p > c; }).length;
    });

    return {
      score: finalScore,
      confPct: Math.round(conf * 100),
      gate: gate,
      verdict: verdict,
      fresh: Math.round(freshNorm * 100),
      spark: Math.round(sparkNorm * 100),
      arc: Math.round(arcNorm * 100),
      voice: Math.round(voiceNorm * 100),
      tokens: annotated,
      cards: cards,
      braille: renderBrailleCrest(curve)
    };
  }

  function initWordCompass() {
    var box = document.getElementById("wcInput");
    if (!box) return;

    var sparkIdx = 0;
    var flowOn = false;
    var flowTimer = null;
    var flowSec = 60;

    function updateView() {
      var r = scoreCollection(box.value);
      var scoreEl = document.getElementById("wcScoreVal");
      var verdictEl = document.getElementById("wcVerdict");
      var gateEl = document.getElementById("wcGatePill");
      if (scoreEl) scoreEl.textContent = String(r.score) + "/100";
      if (verdictEl) verdictEl.textContent = r.verdict;
      if (gateEl) gateEl.textContent = r.gate + " (" + String(r.confPct) + "% confidence)";

      var pairs = [
        ["wcFreshVal", r.fresh],
        ["wcSparkVal", r.spark],
        ["wcArcVal", r.arc],
        ["wcVoiceVal", r.voice]
      ];
      pairs.forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el) el.textContent = String(pair[1]) + "/100";
      });

      var poly = document.getElementById("wcCompassPoly");
      if (poly) {
        var nY = 62 - (8 + 0.42 * r.fresh);
        var eX = 62 + (8 + 0.42 * r.spark);
        var sY = 62 + (8 + 0.42 * r.arc);
        var wX = 62 - (8 + 0.42 * r.voice);
        poly.setAttribute("points", "62," + nY.toFixed(1) + " " + eX.toFixed(1) + ",62 62," + sY.toFixed(1) + " " + wX.toFixed(1) + ",62");
      }

      var cloud = document.getElementById("wcTokenCloud");
      if (cloud) {
        cloud.replaceChildren();
        r.tokens.slice(0, 120).forEach(function (tok) {
          var btn = document.createElement("span");
          btn.className = "wc-tok wc-tok-" + tok.kind;
          btn.textContent = tok.raw;
          if (tok.tip) {
            btn.title = tok.tip;
            btn.addEventListener("click", function () {
              var banner = document.getElementById("wcSparkBanner");
              var bTitle = document.getElementById("wcSparkTitle");
              var bBody = document.getElementById("wcSparkBody");
              if (banner && bTitle && bBody) {
                banner.hidden = false;
                bTitle.textContent = "Sensory Question for '" + tok.raw + "'";
                bBody.textContent = tok.tip;
              }
            });
          }
          cloud.appendChild(btn);
        });
      }

      var coach = document.getElementById("wcCoachList");
      if (coach) {
        coach.replaceChildren();
        r.cards.forEach(function (c) {
          var wrap = document.createElement("div");
          wrap.className = "wc-coach-card";
          var h = document.createElement("h3");
          h.className = "wc-coach-title";
          h.textContent = c.title;
          var p = document.createElement("p");
          p.className = "wc-coach-body";
          p.textContent = c.body;
          wrap.appendChild(h);
          wrap.appendChild(p);
          coach.appendChild(wrap);
        });
      }

      var brailleEl = document.getElementById("wcBrailleCrest");
      if (brailleEl) brailleEl.textContent = r.braille;
    }

    document.querySelectorAll("[data-wc-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-wc-preset");
        box.value = COMPASS_PRESETS[key] || "";
        updateView();
      });
    });

    var diceBtn = document.getElementById("wcBtnDice");
    if (diceBtn) {
      diceBtn.addEventListener("click", function () {
        var item = SPARK_PROMPTS[sparkIdx % SPARK_PROMPTS.length];
        sparkIdx += 1;
        var banner = document.getElementById("wcSparkBanner");
        var bTitle = document.getElementById("wcSparkTitle");
        var bBody = document.getElementById("wcSparkBody");
        if (banner && bTitle && bBody) {
          banner.hidden = false;
          bTitle.textContent = item.title;
          bBody.textContent = item.body;
        }
      });
    }

    var flowBtn = document.getElementById("wcBtnFlow");
    var flowNote = document.getElementById("wcFlowStatus");
    if (flowBtn) {
      flowBtn.addEventListener("click", function () {
        if (flowOn) {
          flowOn = false;
          clearInterval(flowTimer);
          flowBtn.setAttribute("aria-pressed", "false");
          flowBtn.textContent = "Start 60s No-Backspace Flow";
          if (flowNote) flowNote.textContent = "Flow paused.";
          return;
        }
        flowOn = true;
        flowSec = 60;
        flowBtn.setAttribute("aria-pressed", "true");
        flowBtn.textContent = "Stop Flow Timer";
        box.focus();
        if (flowNote) flowNote.textContent = "60s left - trust your first thought!";
        flowTimer = setInterval(function () {
          flowSec -= 1;
          if (flowSec <= 0) {
            flowOn = false;
            clearInterval(flowTimer);
            flowBtn.setAttribute("aria-pressed", "false");
            flowBtn.textContent = "Start 60s No-Backspace Flow";
            if (flowNote) flowNote.textContent = "60s complete - pure zero-edit first draft!";
          } else if (flowNote) {
            flowNote.textContent = String(flowSec) + "s left - keep moving forward!";
          }
        }, 1000);
      });
    }

    box.addEventListener("keydown", function (ev) {
      if (flowOn && (ev.key === "Backspace" || ev.key === "Delete")) {
        ev.preventDefault();
      }
    });

    box.addEventListener("input", updateView);
    box.value = COMPASS_PRESETS.diner;
    updateView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWordCompass);
  } else {
    initWordCompass();
  }
})();
