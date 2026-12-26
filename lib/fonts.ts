import localFont from "next/font/local";

/**
 * Self-hosted rather than next/font/google.
 *
 * The Google loader fetches fonts.gstatic.com during `next build`, so a flaky
 * fetch failed the deploy — intermittently, which is what made it hard to read.
 * These are the same faces, Latin subset, variable where Google serves one.
 */
export const inter = localFont({
  src: [{ path: "../app/fonts/inter.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const cormorant = localFont({
  src: [
    { path: "../app/fonts/cormorant.woff2", weight: "300 700", style: "normal" },
    {
      path: "../app/fonts/cormorant-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

export const mono = localFont({
  src: [
    { path: "../app/fonts/jetbrains-mono.woff2", weight: "100 800", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const display = localFont({
  src: [{ path: "../app/fonts/archivo-black.woff2", weight: "400", style: "normal" }],
  variable: "--font-archivo-black",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "sans-serif"],
});
