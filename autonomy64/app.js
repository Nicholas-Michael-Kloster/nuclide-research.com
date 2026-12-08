/* Zoe Swellmark Autonomy Console 64 - Interactive Browser Studio Controller
 * Creative Intelligence | Read-Only Browser Scope Edition
 * Zero external CDNs, zero inline styles, pure DOM textContent updates, zero file downloads.
 */
(function () {
  'use strict';

  var Engine = window.ZoeC64Engine;
  var Presets = window.ZoeC64Presets;

  var state = {
    activePresetId: 'PTEST.P8',
    activeLabel: 'PTEST.P8',
    activeRawBytes: Presets.PTEST_P8_BYTES.slice(),
    compareEnabled: false,
    dockScenarioId: 'mid_steady',
    dockBuffer: [],
    inspectFormat: 'p8af',
    bridgeIndex: 0,
    bridgeTimer: null,
    bridgeLogLines: []
  };

  function $(id) {
    return document.getElementById(id);
  }

  function setHidden(el, shouldHide) {
    if (!el) return;
    el.hidden = Boolean(shouldHide);
  }

  var isInternalThemeSync = false;

  // ---- Theme Switcher (c64 / nocturnal / vellum on html[data-theme], nocturnal / vellum on body[data-theme]) ----
  function syncThemeButtons(htmlTheme) {
    var btns = document.querySelectorAll('[data-theme-select]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var match = btn.getAttribute('data-theme-select') === htmlTheme;
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    }
  }

  function applyTheme(themeName, syncFolio) {
    var allowed = { c64: true, nocturnal: true, vellum: true };
    var theme = allowed[themeName] ? themeName : 'c64';
    document.documentElement.setAttribute('data-theme', theme);
    syncThemeButtons(theme);

    if (syncFolio) {
      var folioTarget = theme === 'vellum' ? 'vellum' : 'nocturnal';
      isInternalThemeSync = true;
      try {
        if (window.ZoeTheme && typeof window.ZoeTheme.apply === 'function') {
          window.ZoeTheme.apply(folioTarget, false);
        } else if (document.body) {
          document.body.setAttribute('data-theme', folioTarget);
        }
      } finally {
        isInternalThemeSync = false;
      }
    }
  }

  function initThemes() {
    var btns = document.querySelectorAll('[data-theme-select]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        var t = ev.currentTarget.getAttribute('data-theme-select');
        applyTheme(t, true);
      });
    }

    window.addEventListener('zoe-theme-change', function (ev) {
      if (isInternalThemeSync) return;
      var folioTheme = ev && ev.detail && ev.detail.theme ? ev.detail.theme : 'nocturnal';
      var targetHtml = folioTheme === 'vellum' ? 'vellum' : 'nocturnal';
      document.documentElement.setAttribute('data-theme', targetHtml);
      syncThemeButtons(targetHtml);
    });

    if (typeof MutationObserver === 'function' && document.body) {
      var bodyObs = new MutationObserver(function () {
        if (isInternalThemeSync) return;
        var bTheme = document.body.getAttribute('data-theme');
        if (bTheme === 'vellum' && document.documentElement.getAttribute('data-theme') !== 'vellum') {
          document.documentElement.setAttribute('data-theme', 'vellum');
          syncThemeButtons('vellum');
        } else if (bTheme === 'nocturnal' && document.documentElement.getAttribute('data-theme') === 'vellum') {
          document.documentElement.setAttribute('data-theme', 'nocturnal');
          syncThemeButtons('nocturnal');
        }
      });
      bodyObs.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    }

    var initialFolio = window.ZoeTheme && typeof window.ZoeTheme.get === 'function'
      ? window.ZoeTheme.get()
      : (document.body && document.body.getAttribute('data-theme') === 'vellum' ? 'vellum' : 'nocturnal');
    if (initialFolio === 'vellum') {
      applyTheme('vellum', false);
    } else {
      applyTheme('c64', false);
    }
  }

  // ---- ARIA Tabs (ArrowLeft / ArrowRight / Home / End Roving Tabindex) ----
  function activateTab(tabBtn) {
    var tabs = document.querySelectorAll('.a64-shell > .studio-main > .tab-bar [role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      var selected = t === tabBtn;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.setAttribute('tabindex', selected ? '0' : '-1');
      var panelId = t.getAttribute('aria-controls');
      var panel = $(panelId);
      if (panel) {
        panel.hidden = !selected;
      }
    }
  }

  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.a64-shell > .studio-main > .tab-bar [role="tab"]'));
    for (var i = 0; i < tabs.length; i++) {
      (function (idx) {
        tabs[idx].addEventListener('click', function () {
          activateTab(tabs[idx]);
        });
        tabs[idx].addEventListener('keydown', function (ev) {
          var next = -1;
          if (ev.key === 'ArrowRight') {
            next = (idx + 1) % tabs.length;
          } else if (ev.key === 'ArrowLeft') {
            next = (idx - 1 + tabs.length) % tabs.length;
          } else if (ev.key === 'Home') {
            next = 0;
          } else if (ev.key === 'End') {
            next = tabs.length - 1;
          }
          if (next >= 0) {
            ev.preventDefault();
            activateTab(tabs[next]);
            tabs[next].focus();
          }
        });
      })(i);
    }
  }

  // ---- Tab 1: Autonomy Console 64 (40x25 PETSCII CRT) ----
  function getCompareData() {
    if (!state.compareEnabled) return null;
    var baseId = $('compare-baseline').value;
    var preset = Presets.P8_PRESETS[baseId];
    if (!preset) return null;
    var decoded = Engine.decodeP8File(preset.bytes, 'auto');
    if (!decoded.ok) return null;
    return {
      label: baseId,
      metrics: Engine.summarizeBufferMetrics(decoded.pBytes)
    };
  }

  function renderConsoleTab() {
    var program = $('console-program').value;
    var valBanner = $('console-validation');
    var crtScreen = $('crt-screen');
    var statusLeft = $('crt-status-left');

    if (program === 'AUTOCON64') {
      setHidden(valBanner, true);
      valBanner.textContent = '';
      var seqBlocks = Engine.parseSeqBlocks(Presets.SUBJ07W3_SEQ_TEXT);
      var blockIdx = parseInt($('seq-block-select').value, 10) || 0;
      statusLeft.textContent = 'AUTOCON64.PRG | SUBJ07W3.SEQ';
      crtScreen.textContent = Engine.renderPetsciiAutocon64(seqBlocks, blockIdx);
      return;
    }

    var expectedMode = program === 'AUTO8FULL' ? 'auto8full' : 'autosmall';
    var decoded = Engine.decodeP8File(state.activeRawBytes, expectedMode);
    if (!decoded.ok) {
      valBanner.classList.remove('is-info');
      valBanner.textContent = 'Validation Error: ' + decoded.error;
      setHidden(valBanner, false);
      statusLeft.textContent = program + '.PRG | VALIDATION HALT';
      crtScreen.textContent = [
        ' **** ZOE SWELLMARK ' + program.padEnd(9, ' ') + ' ERROR **** ',
        '                                        ',
        ' ?FORMAT / RAM VALIDATION ERROR         ',
        '                                        ',
        ' ' + decoded.error.slice(0, 38),
        ' ' + decoded.error.slice(38, 76),
        '                                        ',
        ' READY.'
      ].join('\n');
      return;
    }

    valBanner.classList.remove('is-info');
    setHidden(valBanner, true);
    valBanner.textContent = '';
    var metrics = Engine.summarizeBufferMetrics(decoded.pBytes);
    var cmp = getCompareData();
    statusLeft.textContent = program + '.PRG | ' + state.activeLabel + ' (N=' + decoded.n + ')';

    if (program === 'AUTO8FULL') {
      crtScreen.textContent = Engine.renderPetsciiAuto8full(
        state.activeLabel,
        decoded,
        metrics,
        cmp ? cmp.metrics : null,
        cmp ? cmp.label : null
      );
    } else {
      crtScreen.textContent = Engine.renderPetsciiAutosmall(
        state.activeLabel,
        metrics,
        cmp ? cmp.metrics : null,
        cmp ? cmp.label : null
      );
    }
  }

  function loadPreset(presetId, syncProgram) {
    var preset = Presets.P8_PRESETS[presetId];
    if (!preset) return;
    state.activePresetId = presetId;
    state.activeLabel = presetId;
    state.activeRawBytes = preset.bytes.slice();
    $('console-preset').value = presetId;
    if (syncProgram) {
      $('console-program').value = preset.format === 'P8AF' ? 'AUTO8FULL' : 'AUTOSMALL';
    }
    renderConsoleTab();
    updateVmBufferLabel();
    run6502Vm();
  }

  function initConsoleTab() {
    $('console-program').addEventListener('change', function () {
      var prog = $('console-program').value;
      if (state.activePresetId !== 'CUSTOM') {
        var currentPreset = Presets.P8_PRESETS[state.activePresetId];
        if (prog === 'AUTO8FULL' && (!currentPreset || currentPreset.format !== 'P8AF')) {
          loadPreset('KNEEW3D2.P8', false);
          return;
        }
        if (prog === 'AUTOSMALL' && (!currentPreset || currentPreset.format !== 'AUTOSMALL')) {
          loadPreset('PTEST.P8', false);
          return;
        }
      }
      renderConsoleTab();
    });

    $('console-preset').addEventListener('change', function (ev) {
      var val = ev.target.value;
      if (val !== 'CUSTOM') {
        loadPreset(val, true);
      } else {
        renderConsoleTab();
      }
    });

    $('seq-block-select').addEventListener('change', function () {
      $('console-program').value = 'AUTOCON64';
      renderConsoleTab();
    });

    $('compare-baseline').addEventListener('change', function () {
      renderConsoleTab();
    });

    $('compare-toggle-btn').addEventListener('click', function (ev) {
      state.compareEnabled = !state.compareEnabled;
      ev.currentTarget.setAttribute('aria-pressed', state.compareEnabled ? 'true' : 'false');
      ev.currentTarget.textContent = '2-Session Compare: ' + (state.compareEnabled ? 'ON' : 'OFF');
      renderConsoleTab();
    });

    $('reset-preset-btn').addEventListener('click', function () {
      loadPreset('PTEST.P8', true);
      run6502Vm();
    });

    $('p8-file-input').addEventListener('change', function (ev) {
      var files = ev.target.files;
      if (!files || !files.length) return;
      var file = files[0];
      var reader = new FileReader();
      reader.onload = function (loadEv) {
        var arr = new Uint8Array(loadEv.target.result);
        state.activePresetId = 'CUSTOM';
        state.activeLabel = file.name;
        state.activeRawBytes = arr;
        $('console-preset').value = 'CUSTOM';
        renderConsoleTab();
        updateVmBufferLabel();
        run6502Vm();
      };
      reader.readAsArrayBuffer(file);
    });
  }

  // ---- Tab 2: Live 6502 Machine-Code Execution Proof ----
  function updateVmBufferLabel() {
    var decoded = Engine.decodeP8File(state.activeRawBytes, 'auto');
    var label = decoded.ok
      ? state.activeLabel + ' (' + decoded.format + ', N=' + decoded.n + ')'
      : state.activeLabel + ' (INVALID BUFFER)';
    $('vm-buffer-label').value = label;
  }

  function hex2(v) {
    return '$' + (v & 0xFF).toString(16).toUpperCase().padStart(2, '0');
  }

  function hex4(v) {
    return '$' + (v & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  }

  function run6502Vm() {
    var vmVal = $('vm-validation');
    var decoded = Engine.decodeP8File(state.activeRawBytes, 'auto');
    updateVmBufferLabel();

    if (!decoded.ok) {
      vmVal.textContent = '6502 Loader Validation Error: ' + decoded.error;
      setHidden(vmVal, false);
      $('vm-n').textContent = 'ERR';
      $('vm-count').textContent = 'ERR';
      $('vm-ksum').textContent = 'ERR';
      $('vm-kscaled').textContent = 'ERR';
      $('vm-kpct').textContent = 'ERR';
      $('vm-hexdump').textContent = Engine.formatHexDump(Engine.AUTO8_6502_BYTES, Engine.CODE_BASE_ADDR);
      return;
    }

    setHidden(vmVal, true);
    vmVal.textContent = '';

    var thresh = parseInt($('vm-thresh-select').value, 10);
    if (Number.isNaN(thresh)) thresh = Engine.T_050;

    var res;
    try {
      res = Engine.runAuto8Proof(decoded.pBytes, thresh);
    } catch (err) {
      res = { ok: false, error: err && err.message ? err.message : String(err) };
    }
    if (!res || !res.ok) {
      vmVal.textContent = '6502 Execution Error: ' + (res && res.error ? res.error : 'Unknown error');
      setHidden(vmVal, false);
      $('vm-n').textContent = 'ERR';
      $('vm-count').textContent = 'ERR';
      $('vm-ksum').textContent = 'ERR';
      $('vm-kscaled').textContent = 'ERR';
      $('vm-kpct').textContent = 'ERR';
      $('vm-hexdump').textContent = Engine.formatHexDump(Engine.AUTO8_6502_BYTES, Engine.CODE_BASE_ADDR);
      return;
    }

    $('reg-entry').textContent = '$C000 & $C003';
    $('reg-axy').textContent = hex2(res.regs.A) + ' / ' + hex2(res.regs.X) + ' / ' + hex2(res.regs.Y);
    $('reg-pcsp').textContent = hex4(res.regs.PC) + ' / ' + hex2(res.regs.SP);
    $('reg-p').textContent = Engine.formatFlagsP(res.regs.P);
    $('reg-cycles').textContent = res.totalCycles + ' (' + res.countCycles + ' + ' + res.kCycles + ')';
    $('vm-n').textContent = String(res.n);
    $('vm-count').textContent = String(res.countAbove);
    $('vm-ksum').textContent = String(res.masterySum);
    $('vm-kscaled').textContent = String(res.scaledIndex);
    $('vm-kpct').textContent = String(res.masteryPct) + '%';

    var tbody = $('vm-ftable-body');
    var fHeaders = ['k', 'Normalized Tier', 'THRESH', 'F_k (0..255)'];
    tbody.textContent = '';
    for (var k = 0; k < 11; k++) {
      var tr = document.createElement('tr');
      var cells = [
        'F_' + k,
        Engine.TIER_GRID_11[k].toFixed(1),
        String(Engine.THRESH_11[k]),
        String(res.fTable[k])
      ];
      for (var c = 0; c < cells.length; c++) {
        var td = document.createElement('td');
        td.setAttribute('data-label', fHeaders[c]);
        td.textContent = cells[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }

    $('vm-hexdump').textContent = res.hexDump;
  }

  function init6502Tab() {
    $('run-6502-btn').addEventListener('click', function () {
      run6502Vm();
    });
    $('load-ptest-6502-btn').addEventListener('click', function () {
      loadPreset('PTEST.P8', true);
      run6502Vm();
    });
    $('vm-thresh-select').addEventListener('change', function () {
      run6502Vm();
    });
  }

  // ---- Tab 3: Universal Dock (Pre-Computed Verified Scenarios, Read-Only .P8 Inspector & .D64) ----
  function updateDockBufferStatus() {
    var samples = state.dockBuffer.length ? state.dockBuffer : [0.5];
    var preview = samples.slice(-6).map(function (v) { return v.toFixed(3); }).join(', ');
    $('dock-buffer-status').textContent = 'Session buffer: ' + state.dockBuffer.length + ' samples [' + preview + ']';
  }

  function updateDockScores() {
    var sc = Presets.DOCK_SCENARIOS[state.dockScenarioId] || Presets.DOCK_SCENARIOS.mid_steady;
    var assistedP = parseFloat($('exo-assisted-p').value);
    $('exo-assisted-val').textContent = assistedP.toFixed(3);

    var transfer = Engine.computeAutonomyTransfer(assistedP, sc.free_gait.score);

    $('sts-p-out').textContent = sc.sts.score.toFixed(3);
    $('sts-byte-out').textContent = 'byte ' + sc.sts.byte_val + ' (0x' + sc.sts.byte_val.toString(16).toUpperCase().padStart(2, '0') + ')';
    $('sts-sub-out').textContent = sc.sts.summary;

    $('gait-p-out').textContent = sc.free_gait.score.toFixed(3);
    $('gait-byte-out').textContent = 'byte ' + sc.free_gait.byte_val + ' (0x' + sc.free_gait.byte_val.toString(16).toUpperCase().padStart(2, '0') + ')';
    $('gait-sub-out').textContent = sc.free_gait.summary;

    var sign = transfer.delta_transfer >= 0 ? '+' : '';
    $('transfer-summary').textContent =
      'Delta Transfer: ' + sign + transfer.delta_transfer.toFixed(3) +
      ' | Transfer Ratio: ' + transfer.transfer_ratio.toFixed(3) + 'x';

    return { sts: sc.sts.score, gait: sc.free_gait.score };
  }

  function renderP8InspectModal() {
    var samples = state.dockBuffer.length ? state.dockBuffer : [0.906, 0.875];
    var bytes = state.inspectFormat === 'autosmall'
      ? Engine.encodeP8Small(samples)
      : Engine.encodeP8AF(samples, 5);
    var decoded = Engine.decodeP8File(bytes, 'auto');

    var tabBtns = document.querySelectorAll('#p8InspectTabGroup button[data-p8-tab]');
    var activeTabId = 'p8-tab-p8af';
    for (var i = 0; i < tabBtns.length; i++) {
      var active = tabBtns[i].getAttribute('data-p8-tab') === state.inspectFormat;
      tabBtns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      tabBtns[i].setAttribute('tabindex', active ? '0' : '-1');
      if (active && tabBtns[i].id) {
        activeTabId = tabBtns[i].id;
      }
    }

    var metaEl = $('p8InspectMeta');
    metaEl.textContent = decoded.ok
      ? ('Format: ' + decoded.format + ' | Samples N=' + decoded.n + ' | Total Bytes=' + bytes.length + ' | Read-Only Sandbox (Zero File Downloads)')
      : 'Buffer Inspection';

    var preEl = $('p8InspectPre');
    preEl.setAttribute('aria-labelledby', activeTabId);
    preEl.textContent = Engine.formatHexDump(bytes, 0x0400);
  }

  function renderD64Manifest() {
    var m = Presets.D64_MANIFEST;
    $('d64-disk-meta').textContent =
      'Image: ' + m.imageName +
      ' | Label: ' + m.diskName +
      ' | ID: ' + m.diskId +
      ' | ' + m.totalBytes.toLocaleString('en-US') + ' bytes (' + m.tracks + ' tracks, ' + m.totalSectors + ' sectors)';

    var tbody = $('d64-manifest-body');
    var mHeaders = ['Filename', 'Type', 'Track / Sector', 'Sectors', 'Bytes'];
    tbody.textContent = '';
    for (var i = 0; i < m.files.length; i++) {
      var f = m.files[i];
      var tr = document.createElement('tr');
      var cols = [
        f.name,
        f.type_name,
        'T' + f.start_track + ' / S' + f.start_sector,
        String(f.sector_count),
        String(f.byte_size)
      ];
      for (var c = 0; c < cols.length; c++) {
        var td = document.createElement('td');
        td.setAttribute('data-label', mHeaders[c]);
        td.textContent = cols[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }

  function initDockTab() {
    var scenarioSel = $('dock-scenario-select');
    if (scenarioSel) {
      scenarioSel.addEventListener('change', function (ev) {
        state.dockScenarioId = ev.target.value;
        var sc = Presets.DOCK_SCENARIOS[state.dockScenarioId];
        if (sc && $('exo-assisted-p')) {
          $('exo-assisted-p').value = String(sc.assisted_ref);
        }
        updateDockScores();
      });
    }

    $('exo-assisted-p').addEventListener('input', updateDockScores);

    var initial = updateDockScores();
    state.dockBuffer = [initial.sts, initial.gait];
    updateDockBufferStatus();

    var microBtns = document.querySelectorAll('[data-micro-level]');
    for (var m = 0; m < microBtns.length; m++) {
      microBtns[m].addEventListener('click', function (ev) {
        var lvl = parseInt(ev.currentTarget.getAttribute('data-micro-level'), 10);
        var scored = Engine.scoreMicroLevel(lvl);
        state.dockBuffer.push(scored.p);
        updateDockBufferStatus();
      });
    }

    $('dock-append-scores-btn').addEventListener('click', function () {
      var res = updateDockScores();
      state.dockBuffer.push(res.sts, res.gait);
      updateDockBufferStatus();
    });

    $('dock-clear-btn').addEventListener('click', function () {
      state.dockBuffer = [];
      updateDockBufferStatus();
    });

    $('dock-send-console-btn').addEventListener('click', function () {
      var samples = state.dockBuffer.length ? state.dockBuffer : [updateDockScores().sts];
      state.activePresetId = 'CUSTOM';
      state.activeLabel = 'DOCK_SESSION.P8';
      state.activeRawBytes = Engine.encodeP8Small(samples);
      $('console-preset').value = 'CUSTOM';
      $('console-program').value = 'AUTOSMALL';
      renderConsoleTab();
      updateVmBufferLabel();
      run6502Vm();
      var consoleTabBtn = $('tab-btn-console');
      activateTab(consoleTabBtn);
      if (consoleTabBtn && typeof consoleTabBtn.focus === 'function') {
        consoleTabBtn.focus();
      }
    });

    // Read-Only .P8 Header & Hex Modal (Read-Only Browser Scope)
    var modal = $('p8InspectModal');
    var btnP8af = $('inspect-p8af-btn');
    var btnSmall = $('inspect-autosmall-btn');
    var btnClose = $('closeP8InspectModal');
    var lastFocused = null;

    function getModalFocusables() {
      var panel = modal ? modal.querySelector('.modal-panel') : null;
      if (!panel) return [];
      var nodes = panel.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      var out = [];
      for (var i = 0; i < nodes.length; i++) {
        if (!nodes[i].hidden && nodes[i].offsetParent !== null) {
          out.push(nodes[i]);
        }
      }
      return out;
    }

    function openP8Modal(fmt, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      state.inspectFormat = fmt;
      renderP8InspectModal();
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      if (btnClose && typeof btnClose.focus === 'function') {
        btnClose.focus();
      }
    }

    function closeP8Modal() {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    btnP8af.addEventListener('click', function () {
      openP8Modal('p8af', btnP8af);
    });
    btnSmall.addEventListener('click', function () {
      openP8Modal('autosmall', btnSmall);
    });
    btnClose.addEventListener('click', closeP8Modal);
    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) closeP8Modal();
    });
    document.addEventListener('keydown', function (ev) {
      if (modal.hidden) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeP8Modal();
        return;
      }
      if (ev.key === 'Tab') {
        var focusables = getModalFocusables();
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        var activeEl = document.activeElement;
        if (ev.shiftKey) {
          if (activeEl === firstEl || !modal.contains(activeEl)) {
            ev.preventDefault();
            lastEl.focus();
          }
        } else if (activeEl === lastEl || !modal.contains(activeEl)) {
          ev.preventDefault();
          firstEl.focus();
        }
      }
    });

    var p8ModalTabs = Array.prototype.slice.call(document.querySelectorAll('#p8InspectTabGroup button[data-p8-tab]'));
    for (var pt = 0; pt < p8ModalTabs.length; pt++) {
      (function (tIdx) {
        var tabBtn = p8ModalTabs[tIdx];
        tabBtn.addEventListener('click', function () {
          state.inspectFormat = tabBtn.getAttribute('data-p8-tab') || 'p8af';
          renderP8InspectModal();
        });
        tabBtn.addEventListener('keydown', function (ev) {
          var nextIdx = -1;
          if (ev.key === 'ArrowRight') {
            nextIdx = (tIdx + 1) % p8ModalTabs.length;
          } else if (ev.key === 'ArrowLeft') {
            nextIdx = (tIdx - 1 + p8ModalTabs.length) % p8ModalTabs.length;
          } else if (ev.key === 'Home') {
            nextIdx = 0;
          } else if (ev.key === 'End') {
            nextIdx = p8ModalTabs.length - 1;
          }
          if (nextIdx >= 0) {
            ev.preventDefault();
            var nextBtn = p8ModalTabs[nextIdx];
            state.inspectFormat = nextBtn.getAttribute('data-p8-tab') || 'p8af';
            renderP8InspectModal();
            nextBtn.focus();
          }
        });
      })(pt);
    }

    renderD64Manifest();
  }

  // ---- Tab 4: Live Serial Bridge Therapy Arcade ----
  function processBridgeLine(lineText) {
    var valBanner = $('bridge-validation');
    try {
      var parsed = Engine.parseAm1Line(lineText);
      var frame = Engine.encodeC64Frame(parsed.tag, parsed.v1, parsed.v2, parsed.v3);
      setHidden(valBanner, true);
      valBanner.textContent = '';

      $('bridge-wire-frame').textContent = frame.display;

      var pct1 = Math.round((frame.b1 / 255) * 100);
      var pct2 = Math.round((frame.b2 / 255) * 100);
      var pct3 = Math.round((frame.b3 / 255) * 100);

      $('gauge-b1').value = frame.b1;
      $('gauge-b2').value = frame.b2;
      $('gauge-b3').value = frame.b3;
      $('gauge-b1-val').textContent = frame.b1 + ' / 255 (' + pct1 + '%)';
      $('gauge-b2-val').textContent = frame.b2 + ' / 255 (' + pct2 + '%)';
      $('gauge-b3-val').textContent = frame.b3 + ' / 255 (' + pct3 + '%)';

      $('bridge-crt-screen').textContent = Engine.renderPetsciiArcade(frame);

      state.bridgeLogLines.unshift('RX "' + lineText.trim() + '" -> TX "' + frame.display + '"');
      if (state.bridgeLogLines.length > 12) {
        state.bridgeLogLines.length = 12;
      }
      $('bridge-log').textContent = state.bridgeLogLines.join('\n');
    } catch (err) {
      valBanner.textContent = 'Bridge Frame Error: ' + err.message;
      setHidden(valBanner, false);
    }
  }

  function stepBridgeFrame() {
    var frames = Presets.SERIAL_STREAM_FRAMES;
    var line = frames[state.bridgeIndex % frames.length];
    state.bridgeIndex = (state.bridgeIndex + 1) % frames.length;
    $('bridge-custom-input').value = line;
    processBridgeLine(line);
  }

  function initBridgeTab() {
    stepBridgeFrame();

    $('bridge-step-btn').addEventListener('click', function () {
      stepBridgeFrame();
    });

    $('bridge-stream-btn').addEventListener('click', function (ev) {
      var btn = ev.currentTarget;
      if (state.bridgeTimer !== null) {
        window.clearInterval(state.bridgeTimer);
        state.bridgeTimer = null;
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = 'Start Stream';
      } else {
        btn.setAttribute('aria-pressed', 'true');
        btn.textContent = 'Pause Stream';
        state.bridgeTimer = window.setInterval(stepBridgeFrame, 900);
      }
    });

    $('bridge-send-btn').addEventListener('click', function () {
      processBridgeLine($('bridge-custom-input').value);
    });

    $('bridge-custom-input').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        processBridgeLine($('bridge-custom-input').value);
      }
    });

    window.addEventListener('pagehide', function () {
      if (state.bridgeTimer !== null) {
        window.clearInterval(state.bridgeTimer);
        state.bridgeTimer = null;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemes();
    initTabs();
    initConsoleTab();
    init6502Tab();
    initDockTab();
    initBridgeTab();

    loadPreset('PTEST.P8', true);
  });
})();
