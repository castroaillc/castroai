// Remotion helpers: load the brand fonts and expose the tokens for compositions.
// Requires the optional peer dependency @remotion/google-fonts.
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { tokens } from "./index.js";

const w = (list) => list.map(String);

/** Call once at module scope in your Root.tsx. Returns CSS font-family strings. */
export function loadBrandFonts() {
  const body = loadInter("normal", { weights: w(tokens.font.body.weights), subsets: ["latin"] });
  const heading = loadSpaceGrotesk("normal", { weights: w(tokens.font.heading.weights), subsets: ["latin"] });
  const mono = loadJetBrainsMono("normal", { weights: w(tokens.font.mono.weights), subsets: ["latin"] });
  return { body: body.fontFamily, heading: heading.fontFamily, mono: mono.fontFamily };
}

/** Video-friendly palette: the dark (night) theme plus brand accents. */
export const video = {
  bg: tokens.palette["night-900"],
  surface: tokens.palette["ink-900"],
  text: tokens.palette["night-100"],
  muted: tokens.palette["night-300"],
  line: tokens.palette["night-600"],
  grid: tokens.palette["night-800"],
  signal: tokens.palette["signal-500"],
  signalText: tokens.palette["signal-300"],
  blueprint: tokens.palette["blueprint-300"],
  paper: tokens.palette.paper,
  ink: tokens.palette["ink-900"],
};

/** The six stages used across the series. */
export const stages = ["Problem", "Requirements", "Architecture", "Build", "Test", "Deploy"];

export { tokens };
