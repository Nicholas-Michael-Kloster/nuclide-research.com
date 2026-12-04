import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function parseHexColor(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) {
    return null;
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function relLum(rgb) {
  const lin = rgb.map((v) => {
    const s = Math.max(0, Math.min(255, v)) / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(rgb1, rgb2) {
  const l1 = relLum(rgb1);
  const l2 = relLum(rgb2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extractVarFromBlock(blockText, varName) {
  const re = new RegExp(`${varName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*(#[0-9a-f]{6})`, "i");
  const m = blockText.match(re);
  return m ? m[1] : null;
}

function parseCssBlocks(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(clean)) !== null) {
    blocks.push({
      selector: m[1].trim().replace(/\s+/g, " "),
      body: m[2].trim()
    });
  }
  return blocks;
}

function resolveVar(varName, theme, aura, blocks) {
  let val = null;
  for (const b of blocks) {
    for (const sel of b.selector.split(",").map((s) => s.trim())) {
      const matchesRoot = sel === ":root";
      const matchesVellum = theme === "vellum" && sel === 'body[data-theme="vellum"]';
      const matchesAura = sel === `body[data-aura="${aura}"]`;
      const matchesVellumAura = theme === "vellum" && sel === `body[data-theme="vellum"][data-aura="${aura}"]`;
      if (matchesRoot || matchesVellum || matchesAura || matchesVellumAura) {
        const found = extractVarFromBlock(b.body, varName);
        if (found) val = found;
      }
    }
  }
  return val;
}

function resolveActiveTabColors(theme, aura, styleBlocks, abBlocks) {
  const accentHex = resolveVar("--zs-accent", theme, aura, styleBlocks);
  let fgVal = null;
  let bgVal = null;

  for (const b of abBlocks) {
    for (const sel of b.selector.split(",").map((s) => s.trim())) {
      const hasTabClass = /\.(?:ab-tab-btn|filter-btn|mode-tab-btn)\.is-active\b/.test(sel);
      if (!hasTabClass || sel.includes(":hover")) continue;
      if (sel.includes('[data-theme="vellum"]') && theme !== "vellum") continue;
      if (sel.includes('[data-theme="nocturnal"]') && theme !== "nocturnal") continue;
      const auraMatch = sel.match(/\[data-aura="([^"]+)"\]/);
      if (auraMatch && auraMatch[1] !== aura) continue;

      const colorMatch = b.body.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
      if (colorMatch) fgVal = colorMatch[1].trim();
      const bgMatch = b.body.match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i);
      if (bgMatch) bgVal = bgMatch[1].trim();
    }
  }

  function resolveToken(raw) {
    if (!raw) return null;
    if (raw.startsWith("#")) return raw;
    const varMatch = raw.match(/var\(\s*(--[a-z0-9-]+)(?:\s*,\s*([^)]+))?\)/i);
    if (varMatch) {
      return resolveVar(varMatch[1], theme, aura, styleBlocks) || (varMatch[2] ? varMatch[2].trim() : null);
    }
    return null;
  }

  return {
    fgHex: resolveToken(fgVal),
    bgHex: resolveToken(bgVal) || accentHex
  };
}

test("all 6 auras x both themes maintain >= 4.5:1 WCAG AA contrast on /ablation/ active tab buttons", () => {
  const stylesCss = fs.readFileSync(path.join(REPO_ROOT, "styles.css"), "utf8");
  const abCss = fs.readFileSync(path.join(REPO_ROOT, "ablation/ablation.css"), "utf8");
  const styleBlocks = parseCssBlocks(stylesCss);
  const abBlocks = parseCssBlocks(abCss);

  const failures = [];
  for (const theme of ["nocturnal", "vellum"]) {
    for (const aura of ["ruby", "rose", "aqua", "gold", "mint", "orchid"]) {
      const { fgHex, bgHex } = resolveActiveTabColors(theme, aura, styleBlocks, abBlocks);
      assert.ok(fgHex && bgHex, `Could not resolve colors for ${theme}/${aura}: fg=${fgHex}, bg=${bgHex}`);
      const fgRgb = parseHexColor(fgHex);
      const bgRgb = parseHexColor(bgHex);
      assert.ok(fgRgb && bgRgb, `Non-hex colors for ${theme}/${aura}: fg=${fgHex}, bg=${bgHex}`);
      const ratio = contrastRatio(fgRgb, bgRgb);
      if (ratio < 4.5) {
        failures.push(`${theme}/${aura}: ${fgHex} on ${bgHex} = ${ratio.toFixed(2)}:1 (< 4.5:1 AA)`);
      }
    }
  }

  assert.equal(failures.length, 0, `WCAG AA contrast failures on /ablation/ active tabs:\n${failures.join("\n")}`);
});
