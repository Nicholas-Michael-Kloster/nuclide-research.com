(function () {
  "use strict";

  function initTheme() {
    var toggleBtn = document.getElementById("theme-toggle");
    var lastSyncedTheme = null;

    function applyLocalTheme(siteTheme, syncGlobalChrome) {
      var normalized = siteTheme === "vellum" ? "vellum" : "nocturnal";
      var isNocturnal = normalized === "nocturnal";
      var htmlMode = isNocturnal ? "dark" : "light";

      if (document.documentElement.getAttribute("data-theme") !== htmlMode) {
        document.documentElement.setAttribute("data-theme", htmlMode);
      }

      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
        toggleBtn.setAttribute(
          "aria-label",
          isNocturnal
            ? "Switch to Daylight Vellum theme"
            : "Switch to Nocturnal Obsidian theme"
        );
        toggleBtn.textContent = isNocturnal
          ? "Theme: Nocturnal Obsidian"
          : "Theme: Daylight Vellum";
      }

      if (syncGlobalChrome && lastSyncedTheme !== normalized) {
        lastSyncedTheme = normalized;
        if (window.ZoeTheme && typeof window.ZoeTheme.sync === "function") {
          window.ZoeTheme.sync(normalized);
        }
      } else {
        lastSyncedTheme = normalized;
      }
    }

    var initialSite = window.ZoeTheme && typeof window.ZoeTheme.get === "function"
      ? window.ZoeTheme.get()
      : (document.body && document.body.getAttribute("data-theme") === "vellum" ? "vellum" : "nocturnal");

    applyLocalTheme(initialSite, false);

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        applyLocalTheme(next, false);
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      var bodyObserver = new MutationObserver(function () {
        var bTheme = document.body.getAttribute("data-theme");
        if ((bTheme === "nocturnal" || bTheme === "vellum") && bTheme !== lastSyncedTheme) {
          applyLocalTheme(bTheme, true);
        }
      });
      bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var curSite = document.body && document.body.getAttribute("data-theme") === "vellum"
          ? "vellum"
          : (window.ZoeTheme && typeof window.ZoeTheme.get === "function" ? window.ZoeTheme.get() : "nocturnal");
        var nextSite = curSite === "nocturnal" ? "vellum" : "nocturnal";
        if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
          window.ZoeTheme.apply(nextSite);
          applyLocalTheme(nextSite, false);
        } else {
          if (document.body) {
            document.body.setAttribute("data-theme", nextSite);
          }
          applyLocalTheme(nextSite, false);
        }
      });
    }
  }

  function bindTablistKeyboard(items, onActivate) {
    for (var i = 0; i < items.length; i++) {
      (function (index) {
        var btn = document.getElementById(items[index].id);
        if (!btn) {
          return;
        }
        btn.addEventListener("keydown", function (ev) {
          var nextIndex = -1;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
            nextIndex = (index + 1) % items.length;
          } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
            nextIndex = (index - 1 + items.length) % items.length;
          } else if (ev.key === "Home") {
            nextIndex = 0;
          } else if (ev.key === "End") {
            nextIndex = items.length - 1;
          }
          if (nextIndex !== -1) {
            ev.preventDefault();
            var targetItem = items[nextIndex];
            var targetBtn = document.getElementById(targetItem.id);
            onActivate(targetItem);
            if (targetBtn) {
              targetBtn.focus();
            }
          }
        });
      })(i);
    }
  }

  function initAudienceSwitcher(presetsApi) {
    var tabButtons = [
      { id: "aud-participant", key: "participant" },
      { id: "aud-therapist", key: "therapist" },
      { id: "aud-engineer", key: "engineer" }
    ];
    var panel = document.getElementById("audience-intro-panel");
    if (!panel || !presetsApi || !presetsApi.AUDIENCE_INTROS) {
      return;
    }

    var voiceContractChips = [
      "1. Observe: \"I observed\" sensor facts only",
      "2. Summarize: tier & session delta context",
      "3. Open Choices: \"we can / let's\" human agency"
    ];

    function selectAudience(key) {
      var intro = presetsApi.AUDIENCE_INTROS[key] || presetsApi.AUDIENCE_INTROS.participant;
      for (var i = 0; i < tabButtons.length; i++) {
        var btn = document.getElementById(tabButtons[i].id);
        if (btn) {
          var isSelected = tabButtons[i].key === intro.id;
          btn.setAttribute("aria-selected", isSelected ? "true" : "false");
          btn.setAttribute("tabindex", isSelected ? "0" : "-1");
          if (isSelected) {
            panel.setAttribute("aria-labelledby", tabButtons[i].id);
          }
        }
      }

      panel.textContent = "";

      var roleEl = document.createElement("div");
      roleEl.className = "audience-role";
      roleEl.textContent = intro.roleLabel;

      var titleEl = document.createElement("h3");
      titleEl.textContent = intro.headline;

      var bodyEl = document.createElement("p");
      bodyEl.className = "measure";
      bodyEl.textContent = intro.body;

      var beatsRow = document.createElement("div");
      beatsRow.className = "audience-beats";
      for (var b = 0; b < voiceContractChips.length; b++) {
        var chip = document.createElement("span");
        chip.className = "audience-beat-chip";
        chip.textContent = voiceContractChips[b];
        beatsRow.appendChild(chip);
      }

      var boundEl = document.createElement("p");
      boundEl.className = "audience-boundary";
      boundEl.textContent = intro.boundary;

      panel.appendChild(roleEl);
      panel.appendChild(titleEl);
      panel.appendChild(bodyEl);
      panel.appendChild(beatsRow);
      panel.appendChild(boundEl);
    }

    for (var i = 0; i < tabButtons.length; i++) {
      (function (item) {
        var btn = document.getElementById(item.id);
        if (btn) {
          btn.addEventListener("click", function () {
            selectAudience(item.key);
          });
        }
      })(tabButtons[i]);
    }

    bindTablistKeyboard(tabButtons, function (item) {
      selectAudience(item.key);
    });

    selectAudience("participant");
  }

  function initVoiceLab(voiceEngine, presetsApi) {
    if (!voiceEngine || !presetsApi) {
      return function () { return ""; };
    }

    var presetContainer = document.getElementById("preset-buttons");
    var presetNoteEl = document.getElementById("preset-note");
    var domainEl = document.getElementById("lab-domain");
    var phaseEl = document.getElementById("lab-phase");
    var nEventsEl = document.getElementById("lab-n-events");
    var a50El = document.getElementById("lab-a50");
    var a70El = document.getElementById("lab-a70");
    var a85El = document.getElementById("lab-a85");
    var masteryIdxEl = document.getElementById("lab-mastery-idx");
    var hasPrevBtn = document.getElementById("lab-has-prev");
    var prevA70El = document.getElementById("lab-prev-a70");

    var valA50 = document.getElementById("val-a50");
    var valA70 = document.getElementById("val-a70");
    var valA85 = document.getElementById("val-a85");
    var valMasteryIdx = document.getElementById("val-mastery-idx");
    var valPrevA70 = document.getElementById("val-prev-a70");

    var sensorButtons = [
      document.getElementById("sensor-hr"),
      document.getElementById("sensor-imu"),
      document.getElementById("sensor-can")
    ];

    var modeButtons = [
      { id: "mode-studio", mode: "studio" },
      { id: "mode-ios", mode: "ios" },
      { id: "mode-zoe64", mode: "zoe64" }
    ];

    var outputEl = document.getElementById("lab-output");
    var activeMode = "studio";
    var activePresetId = presetsApi.SESSION_PRESETS[0].id;
    var presetButtonEls = [];
    var latestReflectionText = "";

    function enforceMonotonicTiers(changedSource) {
      if (!a50El || !a70El || !a85El) {
        return;
      }
      var v50 = Number(a50El.value);
      var v70 = Number(a70El.value);
      var v85 = Number(a85El.value);

      if (changedSource === "a50") {
        if (v70 > v50) v70 = v50;
        if (v85 > v70) v85 = v70;
      } else if (changedSource === "a85") {
        if (v70 < v85) v70 = v85;
        if (v50 < v70) v50 = v70;
      } else {
        if (v50 < v70) v50 = v70;
        if (v85 > v70) v85 = v70;
      }

      a50El.value = String(v50);
      a70El.value = String(v70);
      a85El.value = String(v85);
    }

    function updateValueLabels() {
      if (valA50 && a50El) {
        valA50.textContent = a50El.value + "%";
      }
      if (valA70 && a70El) {
        valA70.textContent = a70El.value + "%";
      }
      if (valA85 && a85El) {
        valA85.textContent = a85El.value + "%";
      }
      if (valMasteryIdx && masteryIdxEl) {
        valMasteryIdx.textContent = Number(masteryIdxEl.value).toFixed(2);
      }
      var hasPrev = hasPrevBtn && hasPrevBtn.getAttribute("aria-checked") === "true";
      if (prevA70El) {
        prevA70El.disabled = !hasPrev;
      }
      if (valPrevA70 && prevA70El) {
        valPrevA70.textContent = hasPrev ? prevA70El.value + "%" : "Baseline (none)";
      }
    }

    function readSummaryFromControls() {
      var nRaw = nEventsEl ? parseInt(nEventsEl.value, 10) : 0;
      if (!Number.isFinite(nRaw) || nRaw < 0) {
        nRaw = 0;
      }

      var hasPrev = hasPrevBtn && hasPrevBtn.getAttribute("aria-checked") === "true";
      var missing = [];
      for (var i = 0; i < sensorButtons.length; i++) {
        var btn = sensorButtons[i];
        if (btn && btn.getAttribute("aria-checked") === "true") {
          var ch = btn.getAttribute("data-channel");
          if (ch) {
            missing.push(ch);
          }
        }
      }

      return {
        domain: domainEl ? domainEl.value : "knee_exo",
        phase: phaseEl ? phaseEl.value : "early",
        n_events: nRaw,
        acceptable_share: a50El ? Number(a50El.value) / 100 : 0,
        good_share: a70El ? Number(a70El.value) / 100 : 0,
        mastery_share: a85El ? Number(a85El.value) / 100 : 0,
        mastery_index: masteryIdxEl ? Number(masteryIdxEl.value) : 0,
        prev_good_share: hasPrev && prevA70El ? Number(prevA70El.value) / 100 : null,
        missing_channels: missing
      };
    }

    function buildUncertaintyBanner(noticeText) {
      var banner = document.createElement("div");
      banner.className = "uncertainty-banner";
      banner.setAttribute("role", "status");
      if (!noticeText) {
        banner.hidden = true;
      } else {
        banner.hidden = false;
        banner.textContent = noticeText;
      }
      return banner;
    }

    function buildSelfLintPill(copyToCheck) {
      var check = voiceEngine.lintZoeCopy(copyToCheck);
      var pill = document.createElement("span");
      pill.className = "self-lint-pill";
      pill.textContent = check.ok
        ? "Constitutional Self-Lint: PASS (0/5 rules flagged)"
        : "Constitutional Self-Lint: FLAGGED (" + check.violations.length + ")";
      return pill;
    }

    function buildBeatBlock(kickerText, bodyText, isWarm) {
      var block = document.createElement("div");
      block.className = "beat-block";

      var kicker = document.createElement("div");
      kicker.className = isWarm ? "beat-kicker beat-kicker-warm" : "beat-kicker";
      kicker.textContent = kickerText;

      var p = document.createElement("p");
      p.className = "measure";
      p.textContent = bodyText;

      block.appendChild(kicker);
      block.appendChild(p);
      return block;
    }

    function renderReflection() {
      updateValueLabels();
      if (!outputEl) {
        return;
      }
      var summary = readSummaryFromControls();
      var reflection = voiceEngine.generateZoeReflection(summary);
      outputEl.textContent = "";

      if (activeMode === "studio") {
        var studioFullCopy =
          reflection.studio_card.headline + ". " +
          reflection.studio_card.body + " " +
          reflection.studio_card.choices.join(" ") +
          (reflection.uncertainty_notice ? " " + reflection.uncertainty_notice : "");
        latestReflectionText = studioFullCopy;

        var card = document.createElement("div");
        card.className = "studio-card";

        var topRow = document.createElement("div");
        topRow.className = "studio-card-top";

        var head = document.createElement("h3");
        head.textContent = reflection.studio_card.headline;

        topRow.appendChild(head);
        topRow.appendChild(buildSelfLintPill(studioFullCopy));

        var metrics = document.createElement("div");
        metrics.className = "studio-metrics";
        metrics.textContent = reflection.studio_card.metrics_line;

        var beatsWrap = document.createElement("div");
        beatsWrap.className = "reflection-beats";
        beatsWrap.appendChild(buildBeatBlock("Beat 1 · Observe (Sensor Telemetry)", reflection.describe, false));
        beatsWrap.appendChild(buildBeatBlock("Beat 2 · Summarize (Context & Delta)", reflection.interpret, true));

        var choicesTitle = document.createElement("h4");
        choicesTitle.textContent = "Beat 3 · Collaborative Open Choices";

        var list = document.createElement("ol");
        list.className = "studio-choices";
        for (var c = 0; c < reflection.studio_card.choices.length; c++) {
          var li = document.createElement("li");
          li.textContent = reflection.studio_card.choices[c];
          list.appendChild(li);
        }

        card.appendChild(topRow);
        card.appendChild(metrics);
        card.appendChild(beatsWrap);
        card.appendChild(choicesTitle);
        card.appendChild(list);
        card.appendChild(buildUncertaintyBanner(reflection.uncertainty_notice));
        outputEl.appendChild(card);
      } else if (activeMode === "ios") {
        latestReflectionText = reflection.ios_summary;

        var iosBox = document.createElement("div");
        iosBox.className = "ios-frame";

        var iosTop = document.createElement("div");
        iosTop.className = "studio-card-top";

        var iosHead = document.createElement("div");
        iosHead.className = "ios-header";
        iosHead.textContent = "Zoe iPhone / Bedside Check-In";

        iosTop.appendChild(iosHead);
        iosTop.appendChild(buildSelfLintPill(reflection.ios_summary));

        var iosText = document.createElement("p");
        iosText.textContent = reflection.ios_summary;

        var iosConst = document.createElement("p");
        iosConst.className = "audience-boundary";
        iosConst.textContent =
          "advisory_only=" +
          reflection.constitutional.advisory_only +
          " | clinical_action_authorized=" +
          reflection.constitutional.clinical_action_authorized;

        iosBox.appendChild(iosTop);
        iosBox.appendChild(iosText);
        iosBox.appendChild(iosConst);
        iosBox.appendChild(buildUncertaintyBanner(reflection.uncertainty_notice));
        outputEl.appendChild(iosBox);
      } else {
        latestReflectionText = reflection.zoe64_compact_lines.join(" ");

        var bezel = document.createElement("div");
        bezel.className = "c64-bezel";

        var screen = document.createElement("pre");
        screen.className = "c64-screen";
        screen.textContent = reflection.zoe64_lines.join("\n");

        var subHead = document.createElement("div");
        subHead.className = "c64-subhead";
        subHead.textContent = "Compact 40-Column Readout";

        var compactScreen = document.createElement("pre");
        compactScreen.className = "c64-screen";
        compactScreen.textContent = reflection.zoe64_compact_lines.join("\n");

        bezel.appendChild(screen);
        bezel.appendChild(subHead);
        bezel.appendChild(compactScreen);
        bezel.appendChild(buildUncertaintyBanner(reflection.uncertainty_notice));
        outputEl.appendChild(bezel);
      }
    }

    function setActiveMode(nextMode) {
      activeMode = nextMode;
      for (var i = 0; i < modeButtons.length; i++) {
        var btn = document.getElementById(modeButtons[i].id);
        if (btn) {
          var isSelected = modeButtons[i].mode === activeMode;
          btn.setAttribute("aria-selected", isSelected ? "true" : "false");
          btn.setAttribute("tabindex", isSelected ? "0" : "-1");
          if (isSelected && outputEl) {
            outputEl.setAttribute("aria-labelledby", modeButtons[i].id);
          }
        }
      }
      renderReflection();
    }

    function applyPreset(preset) {
      activePresetId = preset.id;
      for (var i = 0; i < presetButtonEls.length; i++) {
        var item = presetButtonEls[i];
        item.btn.setAttribute("aria-pressed", item.id === activePresetId ? "true" : "false");
      }
      if (presetNoteEl) {
        presetNoteEl.textContent = preset.note || "";
      }

      var s = preset.summary;
      if (domainEl) domainEl.value = s.domain;
      if (phaseEl) phaseEl.value = s.phase;
      if (nEventsEl) nEventsEl.value = String(s.n_events);
      if (a50El) a50El.value = String(voiceEngine.roundHalfUpPct(s.acceptable_share));
      if (a70El) a70El.value = String(voiceEngine.roundHalfUpPct(s.good_share));
      if (a85El) a85El.value = String(voiceEngine.roundHalfUpPct(s.mastery_share));
      if (masteryIdxEl) masteryIdxEl.value = voiceEngine.formatFixed2(s.mastery_index);

      var hasPrev = s.prev_good_share !== null && s.prev_good_share !== undefined;
      if (hasPrevBtn) {
        hasPrevBtn.setAttribute("aria-checked", hasPrev ? "true" : "false");
      }
      if (prevA70El) {
        prevA70El.value = hasPrev ? String(voiceEngine.roundHalfUpPct(s.prev_good_share)) : "50";
      }

      var missingSet = Object.create(null);
      for (var m = 0; m < s.missing_channels.length; m++) {
        missingSet[s.missing_channels[m]] = true;
      }
      for (var k = 0; k < sensorButtons.length; k++) {
        var sb = sensorButtons[k];
        if (sb) {
          var ch = sb.getAttribute("data-channel");
          sb.setAttribute("aria-checked", missingSet[ch] ? "true" : "false");
        }
      }

      renderReflection();
    }

    if (presetContainer) {
      for (var p = 0; p < presetsApi.SESSION_PRESETS.length; p++) {
        (function (preset) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.id = preset.id;
          btn.className = "btn";
          btn.textContent = preset.label;
          btn.setAttribute("aria-pressed", preset.id === activePresetId ? "true" : "false");
          btn.addEventListener("click", function () {
            applyPreset(preset);
          });
          presetContainer.appendChild(btn);
          presetButtonEls.push({ id: preset.id, btn: btn });
        })(presetsApi.SESSION_PRESETS[p]);
      }
    }

    function clearPresetHighlightAndRender(changedTier) {
      if (typeof changedTier === "string") {
        enforceMonotonicTiers(changedTier);
      }
      for (var i = 0; i < presetButtonEls.length; i++) {
        presetButtonEls[i].btn.setAttribute("aria-pressed", "false");
      }
      if (presetNoteEl) {
        presetNoteEl.textContent = "Custom manual telemetry configuration (slider or sensor-dropout override active).";
      }
      renderReflection();
    }

    var generalInputEls = [domainEl, phaseEl, nEventsEl, masteryIdxEl, prevA70El];
    for (var idx = 0; idx < generalInputEls.length; idx++) {
      if (generalInputEls[idx]) {
        generalInputEls[idx].addEventListener("input", function () { clearPresetHighlightAndRender(null); });
        generalInputEls[idx].addEventListener("change", function () { clearPresetHighlightAndRender(null); });
      }
    }

    if (a50El) {
      a50El.addEventListener("input", function () { clearPresetHighlightAndRender("a50"); });
      a50El.addEventListener("change", function () { clearPresetHighlightAndRender("a50"); });
    }
    if (a70El) {
      a70El.addEventListener("input", function () { clearPresetHighlightAndRender("a70"); });
      a70El.addEventListener("change", function () { clearPresetHighlightAndRender("a70"); });
    }
    if (a85El) {
      a85El.addEventListener("input", function () { clearPresetHighlightAndRender("a85"); });
      a85El.addEventListener("change", function () { clearPresetHighlightAndRender("a85"); });
    }

    if (hasPrevBtn) {
      hasPrevBtn.addEventListener("click", function () {
        var checked = hasPrevBtn.getAttribute("aria-checked") === "true";
        hasPrevBtn.setAttribute("aria-checked", checked ? "false" : "true");
        clearPresetHighlightAndRender(null);
      });
    }

    for (var sIdx = 0; sIdx < sensorButtons.length; sIdx++) {
      (function (btn) {
        if (!btn) return;
        btn.addEventListener("click", function () {
          var checked = btn.getAttribute("aria-checked") === "true";
          btn.setAttribute("aria-checked", checked ? "false" : "true");
          clearPresetHighlightAndRender(null);
        });
      })(sensorButtons[sIdx]);
    }

    for (var mIdx = 0; mIdx < modeButtons.length; mIdx++) {
      (function (item) {
        var btn = document.getElementById(item.id);
        if (btn) {
          btn.addEventListener("click", function () {
            setActiveMode(item.mode);
          });
        }
      })(modeButtons[mIdx]);
    }

    bindTablistKeyboard(modeButtons, function (item) {
      setActiveMode(item.mode);
    });

    applyPreset(presetsApi.SESSION_PRESETS[0]);

    return function () {
      return latestReflectionText;
    };
  }

  function initLinter(voiceEngine, presetsApi, getActiveReflectionText) {
    var inputEl = document.getElementById("linter-input");
    var resultsEl = document.getElementById("linter-results");
    var sampleViolationBtn = document.getElementById("linter-sample-violation");
    var sampleCleanBtn = document.getElementById("linter-sample-clean");
    var auditReflectionBtn = document.getElementById("linter-audit-reflection");
    if (!inputEl || !resultsEl || !voiceEngine) {
      return;
    }

    function runLint() {
      var res = voiceEngine.lintZoeCopy(inputEl.value);
      resultsEl.textContent = "";

      var summaryRow = document.createElement("div");
      summaryRow.className = "linter-summary-row";

      var badge = document.createElement("div");
      badge.className = res.ok ? "linter-badge" : "linter-badge is-flagged";
      badge.textContent = res.ok
        ? "PASS: 0 violations"
        : "FLAGGED: " + res.violations.length + " violation(s)";
      summaryRow.appendChild(badge);

      var stats = document.createElement("span");
      stats.className = "linter-stats";
      var wc = typeof res.word_count === "number" ? res.word_count : 0;
      var cc = typeof res.char_count === "number" ? res.char_count : inputEl.value.length;
      stats.textContent = "5 constitutional rules audited · " + wc + " words · " + cc + " chars";
      summaryRow.appendChild(stats);

      resultsEl.appendChild(summaryRow);

      if (Array.isArray(res.categories) && res.categories.length > 0) {
        var catGrid = document.createElement("div");
        catGrid.className = "linter-cat-grid";
        for (var c = 0; c < res.categories.length; c++) {
          var catInfo = res.categories[c];
          var catPill = document.createElement("div");
          catPill.className = catInfo.ok ? "linter-cat-pill" : "linter-cat-pill is-flagged";

          var catTitle = document.createElement("strong");
          catTitle.textContent = catInfo.label;

          var catState = document.createElement("span");
          catState.textContent = catInfo.ok
            ? "PASS (0)"
            : "FLAGGED (" + catInfo.count + ")";

          catPill.appendChild(catTitle);
          catPill.appendChild(catState);
          catGrid.appendChild(catPill);
        }
        resultsEl.appendChild(catGrid);
      }

      if (!res.ok) {
        var list = document.createElement("ul");
        list.className = "linter-list";
        for (var i = 0; i < res.violations.length; i++) {
          var v = res.violations[i];
          var item = document.createElement("li");
          item.className = "linter-item";

          var cat = document.createElement("div");
          cat.className = "linter-cat";
          cat.textContent =
            v.category + " | match: \"" + v.match + "\" | span [" + v.span[0] + ", " + v.span[1] + "]";

          var msg = document.createElement("div");
          msg.textContent = v.message;

          item.appendChild(cat);
          item.appendChild(msg);
          list.appendChild(item);
        }
        resultsEl.appendChild(list);
      }
    }

    if (presetsApi && presetsApi.LINTER_SAMPLES) {
      inputEl.value = presetsApi.LINTER_SAMPLES.clean;
      if (sampleViolationBtn) {
        sampleViolationBtn.addEventListener("click", function () {
          inputEl.value = presetsApi.LINTER_SAMPLES.violation;
          runLint();
        });
      }
      if (sampleCleanBtn) {
        sampleCleanBtn.addEventListener("click", function () {
          inputEl.value = presetsApi.LINTER_SAMPLES.clean;
          runLint();
        });
      }
    }

    if (auditReflectionBtn && typeof getActiveReflectionText === "function") {
      auditReflectionBtn.addEventListener("click", function () {
        var liveCopy = getActiveReflectionText();
        if (liveCopy) {
          inputEl.value = liveCopy;
          runLint();
        }
      });
    }

    inputEl.addEventListener("input", runLint);
    runLint();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initAudienceSwitcher(window.ZoeBlueprintPresets);
    var getActiveReflectionText = initVoiceLab(window.ZoeVoiceEngine, window.ZoeBlueprintPresets);
    initLinter(window.ZoeVoiceEngine, window.ZoeBlueprintPresets, getActiveReflectionText);
  });
})();
