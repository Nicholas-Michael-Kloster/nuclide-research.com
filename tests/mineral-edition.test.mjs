import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const PERSONAL_NAME_RE = /zoe\s+ruth\s+kloster|\bnicholas\b|\bkloster\b|\bzellkernel\b|nicholaskloster2|nick(?:'s|\s+room)|nicholas@nuclide-research\.com|github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io/i;
const VENDOR_RE = /\b(?:Claude|ChatGPT|GPT|OpenAI|Anthropic|Gemini|Google|Llama|Qwen|DeepSeek|Mistral|Cohere|xAI|Grok|Amazon|Bedrock|Ergo|Nova|Titan|MedGemma)\b/i;
const META_VENDOR_RE = /\bMeta\b/;

function hexToRgb(hex) {
  const clean = hex.trim().replace(/^#/, "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function relLum(rgb) {
  const lin = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrast(hexA, hexB) {
  const l1 = relLum(hexToRgb(hexA));
  const l2 = relLum(hexToRgb(hexB));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function makeMineralVmDom(ids = {}) {
  const byId = new Map();
  const drawCalls = [];

  function makeCanvasCtx() {
    return {
      fillStyle: "",
      strokeStyle: "",
      lineWidth: 1,
      fillRect(x, y, w, h) { drawCalls.push(["fillRect", x, y, w, h]); },
      clearRect() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      arc(x, y, r) { drawCalls.push(["arc", x, y, r]); },
      rect(x, y, w, h) { drawCalls.push(["rect", x, y, w, h]); },
      closePath() {},
      fill() { drawCalls.push(["fill"]); },
      stroke() {},
      drawImage() {},
      createImageData(w, h) {
        return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
      },
      getImageData(x, y, w, h) {
        const arr = new Uint8ClampedArray(w * h * 4);
        for (let i = 0; i < arr.length; i += 4) {
          arr[i] = 120;
          arr[i + 1] = 140;
          arr[i + 2] = 150;
          arr[i + 3] = 255;
        }
        return { width: w, height: h, data: arr };
      },
      putImageData() { drawCalls.push(["putImageData"]); }
    };
  }

  function makeNode(id, tag = "DIV") {
    const classes = new Set();
    let currentId = id || "";
    const node = {
      get id() {
        return currentId;
      },
      set id(val) {
        currentId = String(val || "");
        if (currentId) {
          byId.set(currentId, this);
        }
      },
      tagName: String(tag || "DIV").toUpperCase(),
      width: 320,
      height: 240,
      value: "",
      hidden: false,
      href: "",
      title: "",
      textContent: "",
      children: [],
      attrs: {},
      listeners: {},
      classList: {
        add(...items) { items.forEach((c) => classes.add(c)); },
        remove(...items) { items.forEach((c) => classes.delete(c)); },
        toggle(c, force) {
          const on = force === undefined ? !classes.has(c) : Boolean(force);
          if (on) classes.add(c);
          else classes.delete(c);
          return on;
        },
        contains(c) { return classes.has(c); }
      },
      set className(val) {
        classes.clear();
        String(val || "").split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
      },
      get className() {
        return Array.from(classes).join(" ");
      },
      setAttribute(k, v) {
        const str = String(v);
        this.attrs[k] = str;
        if (k === "id" && str) {
          this.id = str;
          byId.set(str, this);
        }
        if (k === "class") {
          this.className = str;
        }
      },
      getAttribute(k) {
        if (k === "class") return this.className || null;
        return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null;
      },
      hasAttribute(k) {
        return Object.prototype.hasOwnProperty.call(this.attrs, k);
      },
      appendChild(child) {
        if (child) {
          child.parentNode = this;
          this.children.push(child);
        }
        return child;
      },
      insertBefore(child) {
        if (child) {
          child.parentNode = this;
          this.children.unshift(child);
        }
        return child;
      },
      removeChild(child) {
        this.children = this.children.filter((c) => c !== child);
        return child;
      },
      contains(other) {
        if (other === this) return true;
        return this.children.some((c) => c === other || (c.contains && c.contains(other)));
      },
      addEventListener(ev, fn) {
        if (!this.listeners[ev]) this.listeners[ev] = [];
        this.listeners[ev].push(fn);
      },
      click() {
        const list = this.listeners.click || [];
        list.forEach((fn) => fn({ type: "click", target: this, preventDefault() {} }));
      },
      getContext() {
        return this.tagName === "CANVAS" ? makeCanvasCtx() : null;
      },
      toDataURL() {
        return "data:image/png;base64,iVBORw0KGgo=";
      },
      querySelector() { return null; },
      querySelectorAll() { return []; }
    };
    return node;
  }

  for (const [id, tag] of Object.entries(ids)) {
    byId.set(id, makeNode(id, tag));
  }

  const metaTheme = makeNode("", "META");
  metaTheme.setAttribute("name", "theme-color");
  metaTheme.setAttribute("content", "#09090B");

  const body = makeNode("body", "BODY");
  body.setAttribute("data-theme", "nocturnal");
  body.setAttribute("data-aura", "ruby");

  function walkTree(root, out = []) {
    for (const c of root.children || []) {
      out.push(c);
      walkTree(c, out);
    }
    return out;
  }

  const doc = {
    readyState: "complete",
    hidden: false,
    body,
    documentElement: makeNode("html", "HTML"),
    listeners: {},
    getElementById(id) {
      return byId.get(id) || null;
    },
    createElement(tag) {
      return makeNode("", tag);
    },
    querySelector(sel) {
      if (sel === 'meta[name="theme-color"]') return metaTheme;
      const all = this.querySelectorAll(sel);
      return all.length > 0 ? all[0] : null;
    },
    querySelectorAll(sel) {
      const nodes = [...byId.values(), ...walkTree(body)];
      const uniq = Array.from(new Set(nodes));
      const attrMatch = sel.match(/^\[([a-z0-9_-]+)\]$/i);
      if (attrMatch) {
        return uniq.filter((n) => n.hasAttribute && n.hasAttribute(attrMatch[1]));
      }
      return [];
    },
    addEventListener(ev, fn) {
      if (!this.listeners[ev]) this.listeners[ev] = [];
      this.listeners[ev].push(fn);
    }
  };

  return { doc, byId, metaTheme, drawCalls, makeNode };
}

test("Mineral Edition site-wide tokens, 4 palette modes, and WCAG AA contrast pairs", () => {
  const stylesCss = fs.readFileSync(path.join(REPO_ROOT, "styles.css"), "utf8");
  const splitCss = fs.readFileSync(path.join(REPO_ROOT, "split-system.css"), "utf8");
  const studioCss = fs.readFileSync(path.join(REPO_ROOT, "zoe-studio.css"), "utf8");

  for (const token of [
    "--mineral-teal: #2E6E86",
    "--archival-bone: #E9E3D3",
    "--obsidian-ink: #0E1012",
    "--vellum-paper: #F2EFE6"
  ]) {
    assert.ok(stylesCss.includes(token), `styles.css missing ${token}`);
    assert.ok(splitCss.includes(token), `split-system.css missing ${token}`);
  }

  for (const mode of ["nocturnal", "mineral", "duotone", "vellum"]) {
    assert.ok(
      splitCss.includes(`[data-palette-mode="${mode}"]`),
      `split-system.css must define high-specificity [data-palette-mode="${mode}"] rule`
    );
  }

  assert.ok(stylesCss.includes('"Geist Sans"'), "styles.css must include Geist Sans in --font-sans");
  assert.ok(stylesCss.includes('"Newsreader"'), "styles.css must include Newsreader in --font-serif");
  assert.ok(stylesCss.includes('"Geist Mono"'), "styles.css must include Geist Mono in --font-mono");
  assert.ok(studioCss.includes('"Geist Sans"') && studioCss.includes('"Geist Mono"'), "zoe-studio.css must harmonize Three-Voice font stacks");

  // Verify core contrast ratios
  assert.ok(contrast("#E9E3D3", "#0E1012") >= 14.5, "Archival Bone on Obsidian Ink must exceed 14.5:1 AAA");
  assert.ok(contrast("#0E1012", "#F2EFE6") >= 16.0, "Obsidian Ink on Warm Vellum must exceed 16.0:1 AAA");
  assert.ok(contrast("#FFFFFF", "#2E6E86") >= 5.5, "White on Mineral Teal must exceed 5.5:1 AA");
  assert.ok(contrast("#F2EFE6", "#2E6E86") >= 4.9, "Warm Vellum on Mineral Teal must exceed 4.9:1 AA");
});

test("chrome.js and split-system.js NuClideMineral state machine, bidirectional theme sync, and stipple rosette modal", () => {
  const chromeCode = fs.readFileSync(path.join(REPO_ROOT, "chrome.js"), "utf8");
  const splitCode = fs.readFileSync(path.join(REPO_ROOT, "split-system.js"), "utf8");

  const { doc, byId, metaTheme, drawCalls } = makeMineralVmDom({
    themeToggle: "BUTTON"
  });
  const store = Object.create(null);
  const winListeners = Object.create(null);

  const win = {
    location: { pathname: "/index.html", protocol: "file:" },
    document: doc,
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
    },
    matchMedia: () => ({ matches: true }),
    CustomEvent: function (type, init) {
      this.type = type;
      this.detail = (init && init.detail) || {};
    },
    addEventListener(ev, fn) {
      if (!winListeners[ev]) winListeners[ev] = [];
      winListeners[ev].push(fn);
    },
    dispatchEvent(ev) {
      const fns = winListeners[ev.type] || [];
      fns.forEach((fn) => fn(ev));
    },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    setTimeout,
    clearTimeout
  };
  win.window = win;

  const ctx = vm.createContext(win);
  vm.runInContext(chromeCode, ctx);
  vm.runInContext(splitCode, ctx);

  assert.ok(win.NuClideMineral, "window.NuClideMineral must be exposed");
  assert.equal(win.NuClideMineral.getMode(), "nocturnal");
  assert.equal(doc.body.getAttribute("data-theme"), "nocturnal");
  assert.equal(doc.body.getAttribute("data-palette-mode"), "nocturnal");
  assert.equal(metaTheme.getAttribute("content"), "#09090B");

  // Cycle nocturnal -> mineral -> duotone -> vellum -> nocturnal
  assert.equal(win.NuClideMineral.cycleMode(), "mineral");
  assert.equal(doc.body.getAttribute("data-theme"), "nocturnal");
  assert.equal(doc.body.getAttribute("data-palette-mode"), "mineral");
  assert.equal(store.nuclide_mineral_mode, "mineral");

  assert.equal(win.NuClideMineral.cycleMode(), "duotone");
  assert.equal(doc.body.getAttribute("data-theme"), "vellum");
  assert.equal(doc.body.getAttribute("data-palette-mode"), "duotone");
  assert.equal(metaTheme.getAttribute("content"), "#FAF9F6");

  assert.equal(win.NuClideMineral.cycleMode(), "vellum");
  assert.equal(doc.body.getAttribute("data-theme"), "vellum");
  assert.equal(doc.body.getAttribute("data-palette-mode"), "vellum");

  // Binary ZoeTheme.apply flips cleanly back to nocturnal
  win.ZoeTheme.apply("nocturnal");
  assert.equal(doc.body.getAttribute("data-theme"), "nocturnal");
  assert.equal(doc.body.getAttribute("data-palette-mode"), "nocturnal");

  // Top-bar controls & universal stipple rosette modal mounted
  assert.ok(byId.get("nsRosetteBtn"), "#nsRosetteBtn must be mounted in top bar");
  assert.ok(byId.get("nsPaletteBtn"), "#nsPaletteBtn must be mounted in top bar");
  const modal = byId.get("stippleInterstitial");
  assert.ok(modal, "#stippleInterstitial must be mounted on document.body");
  assert.equal(modal.hidden, true);

  const beforeDraws = drawCalls.length;
  win.NuClideMineral.openRosette();
  assert.equal(modal.hidden, false);
  assert.ok(modal.classList.contains("is-open"));
  assert.ok(drawCalls.length > beforeDraws, "Opening #stippleInterstitial must render 920-particle rosette onto #interstitialCanvas");

  win.NuClideMineral.closeRosette();
  assert.equal(modal.hidden, true);
  assert.equal(modal.classList.contains("is-open"), false);
});

test("mineral-edition.js 4 views, 3 live-route pillars, 4 raster shaders (with roundRect fallback), WCAG table, and zero-CDN code generator", () => {
  const mineralJs = fs.readFileSync(path.join(REPO_ROOT, "mineral-edition.js"), "utf8");
  const { doc, byId, drawCalls } = makeMineralVmDom({
    "mineral-edition": "SECTION",
    "view-showcase": "DIV",
    "view-system": "DIV",
    "view-raster": "DIV",
    "view-export": "DIV",
    "navBtn-showcase": "BUTTON",
    "navBtn-system": "BUTTON",
    "navBtn-raster": "BUTTON",
    "navBtn-export": "BUTTON",
    "pillarBtn-kinematics": "BUTTON",
    "pillarBtn-zoe": "BUTTON",
    "pillarBtn-security": "BUTTON",
    bentoTopLeft: "SPAN",
    bentoTopRight: "SPAN",
    bentoFooterTag: "SPAN",
    bentoTimecode: "SPAN",
    bentoEpigraph: "P",
    bentoSwatchStack: "DIV",
    bentoTypeSample: "SPAN",
    bentoTypeLabel: "SPAN",
    bentoShaderBadge: "SPAN",
    bentoHeroCanvas: "CANVAS",
    bentoPortraitCanvas: "CANVAS",
    bentoTextureCanvas: "CANVAS",
    stippleHeaderCanvas: "CANVAS",
    browserStageCanvas: "CANVAS",
    studioMainCanvas: "CANVAS",
    folderTab60: "BUTTON",
    folderTab30: "BUTTON",
    swatch10Box: "DIV",
    name60: "SPAN",
    name30: "SPAN",
    name10: "H3",
    dot60: "SPAN",
    dot30: "SPAN",
    role10: "DIV",
    cmyk10: "SPAN",
    rgb10: "SPAN",
    hex10: "SPAN",
    specimenHeadline: "DIV",
    browserTitle: "DIV",
    browserHeroStage: "DIV",
    stageRouteTag: "DIV",
    stageHeroTitle: "H3",
    stageHeroBody: "P",
    stageRouteLink: "A",
    wcagTableBody: "DIV",
    liveTypeInput: "INPUT",
    specimenOutSans: "DIV",
    specimenOutSerif: "DIV",
    specimenOutMono: "DIV",
    studioCanvasLabel: "SPAN",
    codeFilenameLabel: "SPAN",
    codeBlockDisplay: "PRE",
    headerModeLabel: "SPAN",
    btnPlayChoreo: "BUTTON",
    toastBanner: "DIV",
    toastText: "SPAN"
  });
  byId.get("liveTypeInput").value = "Discipline in three tones: mineral teal, archival bone, and obsidian ink.";

  const win = {
    document: doc,
    matchMedia: () => ({ matches: true }),
    addEventListener() {},
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval: () => {},
    Float32Array,
    Uint8ClampedArray,
    Math
  };
  win.window = win;

  vm.runInContext(mineralJs, vm.createContext(win));
  const studio = win.NuClideMineralStudio;
  assert.ok(studio, "window.NuClideMineralStudio must be exposed");

  // Verify initial View I showcase render & swatch stack
  assert.equal(byId.get("bentoSwatchStack").children.length, 3, "#bentoSwatchStack must render 3 pigment pills via createElement");
  assert.ok(byId.get("stageRouteLink").href.includes("am1-vessel/index.html"));

  // Switch across all 3 pillars and verify live route targets
  studio.selectPillar("zoe");
  assert.ok(byId.get("stageRouteLink").href.includes("zoe/index.html"));
  studio.selectPillar("security");
  assert.ok(byId.get("stageRouteLink").href.includes("tomography-arena/index.html"));
  studio.selectPillar("kinematics");

  // Exercise all 4 beats & all 4 raster modes (including capsules arc+lineTo fallback without ctx.roundRect)
  const beforeCapsules = drawCalls.length;
  studio.setBeat(2); // Beat III -> capsules
  assert.equal(studio.getState().shader, "capsules");
  assert.ok(drawCalls.length > beforeCapsules, "Capsules shader must render cleanly even when Canvas2D lacks roundRect");
  studio.setBeat(3); // Beat IV -> static
  assert.equal(studio.getState().shader, "static");

  // Switch to View II and verify WCAG rows & live type tester
  studio.switchView("system");
  assert.equal(byId.get("view-system").hidden, false);
  assert.equal(byId.get("view-showcase").hidden, true);
  assert.ok(byId.get("wcagTableBody").children.length >= 4, "#wcagTableBody must render computed WCAG rows");
  studio.updateTypeSpecimen("Creative Intelligence: shared poise in uncertain worlds.");
  assert.equal(byId.get("specimenOutSans").textContent, "Creative Intelligence: shared poise in uncertain worlds.");
  assert.ok(byId.get("specimenOutMono").textContent.includes("CREATIVE INTELLIGENCE"));

  // Switch to View III and test all 4 built-in studio sources & shaders
  studio.switchView("raster");
  for (const src of ["corset", "hands", "prisms", "zoe"]) {
    studio.selectStudioSource(src);
    assert.equal(studio.getState().studioSource, src);
  }
  for (const sh of ["still", "dots", "capsules", "static"]) {
    studio.setStudioShader(sh);
    assert.ok(byId.get("studioCanvasLabel").textContent.length > 0);
  }

  // Switch to View IV and verify all 3 zero-CDN code snippets
  studio.switchView("export");
  for (const tab of ["tokens", "bento", "shader"]) {
    studio.selectCodeTab(tab);
    const snippet = byId.get("codeBlockDisplay").textContent;
    assert.ok(snippet.length > 100, `Snippet ${tab} must be non-empty`);
    assert.equal(/@import|<link\b|<script\b|cdn\.jsdelivr\.net|style=/i.test(snippet), false, `Snippet ${tab} must be 100% zero-CDN and zero-inline-style`);
    assert.equal(VENDOR_RE.test(snippet) || META_VENDOR_RE.test(snippet), false, `Snippet ${tab} must contain zero vendor names`);
  }
});

test("Mineral Edition strict hygiene, CSP compliance, and data/search parity", () => {
  const mineralCss = fs.readFileSync(path.join(REPO_ROOT, "mineral-edition.css"), "utf8");
  const mineralJs = fs.readFileSync(path.join(REPO_ROOT, "mineral-edition.js"), "utf8");
  const indexHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const sistersData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8"));
  const searchData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "search-index.json"), "utf8"));

  assert.equal(/innerHTML\s*=/.test(mineralJs), false, "mineral-edition.js must contain zero innerHTML assignments");
  assert.equal(/\.style\b|setAttribute\(\s*["']style["']/i.test(mineralJs), false, "mineral-edition.js must contain zero .style or setAttribute('style') mutations");
  assert.equal(new RegExp(["M", "ath\\.e", "xp\\("].join("")).test(mineralJs), false, "mineral-edition.js must contain zero Math.exp( calls");
  assert.equal(/@import|url\(\s*["']?(?!data:)/i.test(mineralCss), false, "mineral-edition.css must contain zero @import or relative url(...) references");

  for (const [label, txt] of [["mineral-edition.css", mineralCss], ["mineral-edition.js", mineralJs], ["index.html", indexHtml]]) {
    assert.equal(txt.includes("\u2014") || /&mdash;/i.test(txt), false, `${label} must contain zero U+2014 or &mdash;`);
    assert.equal(/Operational\s+Metacognition/i.test(txt), false, `${label} must contain zero Operational Metacognition`);
    assert.equal(/\/couture\//i.test(txt), false, `${label} must not reference deleted route /couture/`);
    assert.equal(PERSONAL_NAME_RE.test(txt), false, `${label} must contain zero personal names`);
    assert.equal(VENDOR_RE.test(txt) || META_VENDOR_RE.test(txt), false, `${label} must contain zero third-party vendor/model names`);
  }

  assert.ok(sistersData.mineral_edition_design_system, "sisters-data.json must include mineral_edition_design_system");
  assert.equal(sistersData.mineral_edition_design_system.constitutional.advisory_only, true);
  assert.equal(sistersData.mineral_edition_design_system.constitutional.clinical_action_authorized, false);
  assert.ok(
    searchData.entries.some((e) => e.href === "index.html#mineral-edition"),
    "search-index.json must index index.html#mineral-edition"
  );
});
