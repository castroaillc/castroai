// app/layout.tsx — example. Pair with next-themes (attribute="class") for dark mode.
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Castro AI",
  icons: { icon: "/castro-ai-favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
