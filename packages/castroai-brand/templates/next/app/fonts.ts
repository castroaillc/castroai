// app/fonts.ts — next/font must be called inside the app, so copy this file in.
// The variable names match the ones @castroai/brand/shadcn.css reads.
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

export const fontBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const fontHeading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable} ${fontMono.variable}`;
