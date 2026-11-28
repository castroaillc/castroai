// Castro AI logo as React components (no JSX, so no build step needed).
import { createElement as h } from "react";
import { palette } from "./index.js";

const TRACE = "M44 20H28A8 8 0 0 0 20 28V36A8 8 0 0 0 28 44H39.5";

/**
 * The circuit-trace "C" mark.
 * shape: "tile" (rounded square), "circle" (avatar crop) or "none" (bare mark)
 * theme: "light" for light backgrounds, "dark" for dark backgrounds (affects "none" only)
 * At 32px and below the heavier "small cut" is used automatically.
 */
export function CastroMark({ size = 32, shape = "tile", theme = "light", title = "Castro AI", ...rest }) {
  const small = size <= 32;
  const onGround = shape !== "none";
  const stroke = onGround || theme === "dark" ? palette.paper : palette["ink-900"];
  const sw = small ? 6.5 : 5.5;
  const ring = small ? 3 : 2.5;
  const node = small ? 5.5 : 5;
  const children = [];
  if (title) children.push(h("title", { key: "t" }, title));
  if (shape === "tile") children.push(h("rect", { key: "bg", width: 64, height: 64, rx: 14, fill: palette["ink-900"] }));
  if (shape === "circle") children.push(h("circle", { key: "bg", cx: 32, cy: 32, r: 32, fill: palette["ink-900"] }));
  children.push(
    h("path", { key: "p", d: TRACE, fill: "none", stroke, strokeWidth: sw }),
    h("circle", { key: "pad", cx: 44, cy: 44, r: 4.5, fill: "none", stroke, strokeWidth: ring }),
    h("circle", { key: "node", cx: 44, cy: 20, r: node, fill: palette["signal-500"] })
  );
  return h(
    "svg",
    {
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      role: title ? "img" : undefined,
      "aria-hidden": title ? undefined : true,
      ...rest,
    },
    children
  );
}

/** "Castro" in Space Grotesk Bold + "AI" in JetBrains Mono. Inherits size from font-size. */
export function CastroWordmark({ theme = "light", style, ...rest }) {
  const ink = theme === "dark" ? palette.paper : palette["ink-900"];
  const ai = theme === "dark" ? palette["signal-300"] : palette["signal-700"];
  return h(
    "span",
    { style: { lineHeight: 1, whiteSpace: "nowrap", color: ink, ...style }, ...rest },
    h("span", { style: { fontFamily: "var(--font-heading)", fontWeight: 700, letterSpacing: "-0.035em" } }, "Castro"),
    h("span", { style: { fontFamily: "var(--font-mono)", fontWeight: 500, color: ai, marginLeft: "0.16em" } }, "AI")
  );
}

/** Primary lockup: bare mark + wordmark. `height` sets the mark size; text scales with it. */
export function CastroLogo({ height = 32, theme = "light", style, ...rest }) {
  return h(
    "span",
    {
      role: "img",
      "aria-label": "Castro AI",
      style: { display: "inline-flex", alignItems: "center", gap: height * 0.2, ...style },
      ...rest,
    },
    h(CastroMark, { size: height * 1.1, shape: "none", theme, title: "" }),
    h(CastroWordmark, { theme, style: { fontSize: height * 0.72 }, "aria-hidden": true })
  );
}
