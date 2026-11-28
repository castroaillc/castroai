#!/usr/bin/env node
// Builds every output from tokens/tokens.json. No dependencies: runs on Node 18+.
//   node scripts/build.mjs          build dist/
//   node scripts/build.mjs --check  build, then fail if dist/ differs from what is committed
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const raw = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

// ---------------------------------------------------------------- resolve refs
function lookup(path) {
  return path.split(".").reduce((o, k) => {
    if (o == null || !(k in o)) throw new Error(`Unknown token reference {${path}}`);
    return o[k];
  }, raw);
}
function resolve(value, seen = []) {
  if (typeof value === "string") {
    const m = value.match(/^\{([^}]+)\}$/);
    if (!m) return value;
    if (seen.includes(m[1])) throw new Error(`Circular reference: ${[...seen, m[1]].join(" -> ")}`);
    return resolve(lookup(m[1]), [...seen, m[1]]);
  }
  if (Array.isArray(value)) return value.map((v) => resolve(v, seen));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, seen)]));
  }
  return value;
}
const { contrast: contrastRules, meta, ...rest } = raw;
const t = resolve(rest);
t.meta = { ...meta, version: pkg.version };

// ---------------------------------------------------------------- contrast gate
function lum(hex) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
const report = [];
let failed = 0;
for (const mode of ["light", "dark"]) {
  for (const rule of contrastRules) {
    const fg = t.shadcn[mode][rule.fg];
    const bg = t.shadcn[mode][rule.bg];
    if (!fg || !bg) throw new Error(`Contrast rule names a missing token: ${rule.fg} / ${rule.bg}`);
    const r = ratio(fg, bg);
    const ok = r >= rule.min;
    if (!ok) failed++;
    report.push({ mode, fg: rule.fg, bg: rule.bg, ratio: Math.round(r * 100) / 100, min: rule.min, ok });
  }
}
if (failed) {
  console.error("Contrast check failed:");
  for (const r of report.filter((r) => !r.ok)) console.error(`  [${r.mode}] ${r.fg} on ${r.bg}: ${r.ratio}:1 (needs ${r.min}:1)`);
  process.exit(1);
}

// ---------------------------------------------------------------- helpers
const header = `/* ${meta.name} design tokens v${pkg.version}. GENERATED from tokens/tokens.json. Do not edit by hand. */\n`;
const block = (selector, vars, indent = "  ") =>
  `${selector} {\n${Object.entries(vars).map(([k, v]) => `${indent}${k}: ${v};`).join("\n")}\n}\n`;
const stack = (f) => `var(${f.nextVariable}, "${f.family}"), ${f.fallback}`;
const prefixed = (obj, prefix) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [`--${prefix}${k}`, v]));

const scaleVars = {
  "--font-heading": stack(t.font.heading),
  "--font-body": stack(t.font.body),
  "--font-mono": stack(t.font.mono),
  ...prefixed(t.fontSize, "text-"),
  ...prefixed(t.leading, "leading-"),
  ...prefixed(t.tracking, "tracking-"),
  ...prefixed(t.weight, "weight-"),
  "--measure": t.measure,
  ...prefixed(t.space, "space-"),
  "--container": t.container,
  "--grid-size": t.gridSize,
  ...prefixed(t.radius, "radius-"),
  "--border-width": "1px",
  ...prefixed(t.motion, ""),
};

// ---------------------------------------------------------------- tokens.css (framework-free)
function semanticVars(mode) {
  return {
    ...prefixed(t.semantic[mode], "color-"),
    "--shadow-sm": t.shadow[mode].sm,
    "--shadow-md": t.shadow[mode].md,
  };
}
const darkSel = `.dark,\n[data-theme="dark"]`;
const tokensCss =
  header +
  block(":root", { ...prefixed(t.palette, ""), ...semanticVars("light"), ...scaleVars, "color-scheme": "light" }) +
  "\n" +
  block(darkSel, { ...semanticVars("dark"), "color-scheme": "dark" }) +
  "\n/* Follow the OS unless a theme was picked (.light/.dark class or data-theme). */\n" +
  `@media (prefers-color-scheme: dark) {\n` +
  block(`  :root:not(.light):not(.dark):not([data-theme])`, { ...semanticVars("dark"), "color-scheme": "dark" }, "    ").replace(/\n}\n$/, "\n  }\n") +
  `}\n\n` +
  `body {\n  background: var(--color-bg);\n  color: var(--color-text);\n  font-family: var(--font-body);\n  line-height: var(--leading-body);\n}\n` +
  `h1, h2, h3, h4 {\n  font-family: var(--font-heading);\n  font-weight: var(--weight-semibold);\n  letter-spacing: var(--tracking-heading);\n  line-height: var(--leading-tight);\n}\n` +
  `code, pre, kbd, samp { font-family: var(--font-mono); }\n` +
  `a { color: var(--color-link); }\na:hover { color: var(--color-link-hover); }\n` +
  `:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\n`;

// ---------------------------------------------------------------- shadcn.css (Tailwind v4 + shadcn/ui)
function shadcnVars(mode) {
  return {
    ...prefixed(t.shadcn[mode], ""),
    "--brand-shadow-sm": t.shadow[mode].sm,
    "--brand-shadow-md": t.shadow[mode].md,
  };
}
const colorNames = Object.keys(t.shadcn.light);
const themeInline = {
  ...Object.fromEntries(colorNames.map((n) => [`--color-${n}`, `var(--${n})`])),
  "--font-sans": stack(t.font.body),
  "--font-heading": stack(t.font.heading),
  "--font-mono": stack(t.font.mono),
  "--radius-xs": t.radius.xs,
  "--radius-sm": t.radius.sm,
  "--radius-md": t.radius.md,
  "--radius-lg": t.radius.lg,
  "--radius-xl": t.radius.xl,
  "--radius-2xl": "calc(" + t.radius.xl + " + 4px)",
  "--shadow-sm": "var(--brand-shadow-sm)",
  "--shadow-md": "var(--brand-shadow-md)",
  "--tracking-display": t.tracking.display,
  "--tracking-heading": t.tracking.heading,
  "--tracking-label": t.tracking.label,
  "--text-display": t.fontSize["5xl"],
  "--text-display--line-height": "1",
  "--container-prose": t.measure,
  "--container-site": t.container,
  "--ease-standard": t.motion["ease-standard"],
};
const shadcnCss =
  header +
  `/* Use after \`@import "tailwindcss";\` in your globals.css. Replaces the :root/.dark/@theme blocks shadcn generates. */\n\n` +
  `@custom-variant dark (&:is(.dark *));\n\n` +
  block(":root", { "--radius": t.radius.lg, ...shadcnVars("light") }) +
  "\n" +
  block(".dark", shadcnVars("dark")) +
  "\n" +
  block("@theme inline", themeInline) +
  `
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
  h1, h2, h3, h4 {
    @apply font-heading font-semibold tracking-heading;
  }
  code, pre, kbd, samp {
    @apply font-mono;
  }
}

/* Brand utilities */
@utility mono-label {
  font-family: var(--font-mono);
  font-size: ${t.fontSize.xs};
  font-weight: ${t.weight.semibold};
  letter-spacing: ${t.tracking.label};
  text-transform: uppercase;
  color: var(--signal-text);
}
@utility blueprint-grid {
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: ${t.gridSize} ${t.gridSize};
}
`;

// ---------------------------------------------------------------- JS / TS
const resolvedJson = JSON.stringify(t, null, 2);
const esm = `// GENERATED from tokens/tokens.json. Do not edit by hand.\nexport const tokens = ${resolvedJson};\nexport const palette = tokens.palette;\nexport const colors = tokens.semantic;\nexport const shadcn = tokens.shadcn;\nexport const fonts = tokens.font;\nexport default tokens;\n`;
const cjs = `// GENERATED from tokens/tokens.json. Do not edit by hand.\n"use strict";\nconst tokens = ${resolvedJson};\nmodule.exports = { tokens, palette: tokens.palette, colors: tokens.semantic, shadcn: tokens.shadcn, fonts: tokens.font, default: tokens };\n`;
const dts = `// GENERATED from tokens/tokens.json. Do not edit by hand.\nexport declare const tokens: ${resolvedJson};\nexport declare const palette: typeof tokens.palette;\nexport declare const colors: typeof tokens.semantic;\nexport declare const shadcn: typeof tokens.shadcn;\nexport declare const fonts: typeof tokens.font;\nexport type Mode = keyof typeof tokens.semantic;\nexport type ShadcnColor = keyof typeof tokens.shadcn.light;\nexport default tokens;\n`;

// ---------------------------------------------------------------- shadcn registry items
const strip = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace(/^--/, ""), v]));
const registryTheme = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "castroai-theme",
  type: "registry:theme",
  title: "Castro AI theme",
  description: `Castro AI colors, fonts and radii (v${pkg.version}). Prefer importing @castroai/brand/shadcn.css so updates arrive through the package.`,
  cssVars: {
    theme: strip({
      "--font-sans": themeInline["--font-sans"],
      "--font-heading": themeInline["--font-heading"],
      "--font-mono": themeInline["--font-mono"],
      "--radius-xs": t.radius.xs,
      "--radius-sm": t.radius.sm,
      "--radius-md": t.radius.md,
      "--radius-lg": t.radius.lg,
      "--radius-xl": t.radius.xl,
      "--tracking-heading": t.tracking.heading,
      "--tracking-label": t.tracking.label,
      ...Object.fromEntries(colorNames.map((n) => [`--color-${n}`, `var(--${n})`])),
    }),
    light: { radius: t.radius.lg, ...strip(prefixed(t.shadcn.light, "")) },
    dark: strip(prefixed(t.shadcn.dark, "")),
  },
};
const buttonSrc = readFileSync(join(root, "src/shadcn/button.tsx"), "utf8");
const registryButton = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "castroai-button",
  type: "registry:ui",
  title: "Button (Castro AI)",
  description: "shadcn Button with a `signal` variant for primary calls to action and brand-safe destructive text.",
  dependencies: ["@radix-ui/react-slot", "class-variance-authority"],
  registryDependencies: ["utils"],
  files: [{ path: "components/ui/button.tsx", type: "registry:ui", content: buttonSrc }],
};
const registryIndex = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "castroai",
  homepage: "https://castroai.com",
  items: [registryTheme, registryButton].map(({ $schema, ...item }) => item),
};

// ---------------------------------------------------------------- write
const outputs = {
  "tokens.json": resolvedJson + "\n",
  "tokens.css": tokensCss,
  "shadcn.css": shadcnCss,
  "index.js": esm,
  "index.cjs": cjs,
  "index.d.ts": dts,
  "registry/registry.json": JSON.stringify(registryIndex, null, 2) + "\n",
  "registry/castroai-theme.json": JSON.stringify(registryTheme, null, 2) + "\n",
  "registry/castroai-button.json": JSON.stringify(registryButton, null, 2) + "\n",
  "contrast-report.json": JSON.stringify(report, null, 2) + "\n",
};

const check = process.argv.includes("--check");
if (check) {
  const stale = Object.entries(outputs).filter(([f, c]) => !existsSync(join(dist, f)) || readFileSync(join(dist, f), "utf8") !== c);
  if (stale.length) {
    console.error(`dist/ is out of date: ${stale.map(([f]) => f).join(", ")}. Run npm run build and commit.`);
    process.exit(1);
  }
  console.log("dist/ is up to date.");
} else {
  rmSync(dist, { recursive: true, force: true });
  for (const [file, content] of Object.entries(outputs)) {
    mkdirSync(dirname(join(dist, file)), { recursive: true });
    writeFileSync(join(dist, file), content);
  }
  for (const f of ["logo.js", "logo.d.ts", "remotion.js", "remotion.d.ts"]) copyFileSync(join(root, "src", f), join(dist, f));
  console.log(`Built ${meta.name} tokens v${pkg.version}: ${Object.keys(outputs).length + 4} files, ${report.length} contrast pairs passed.`);
}
