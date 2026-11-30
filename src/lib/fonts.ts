import {
  Assistant,
  Frank_Ruhl_Libre,
  IBM_Plex_Sans_Hebrew,
  Rubik,
} from "next/font/google";

// Self-hosted at build time by next/font: no requests to Google at runtime.
// A font is only downloaded when the active theme actually uses it; only the
// default theme's fonts are preloaded.

/**
 * Display face of the "petrol" theme: precise and technical, like a
 * dimensioned drawing of a handle. Light (300) and medium (500) only.
 */
export const plex = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["300", "500"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

/**
 * Display face of the previous ("logo") theme: rounded and heavy like the
 * logo's lettering. Not preloaded: only that theme uses it.
 */
export const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  weight: "variable",
  variable: "--font-rubik",
  display: "swap",
  preload: false,
});

/**
 * Display face of the default ("gallery") theme, and of "classic": a Hebrew
 * serif with Latin, so both languages share one voice (DESIGN.md §2).
 */
export const frankRuhl = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: "variable",
  variable: "--font-frank-ruhl",
  display: "swap",
});

/** Text and UI, in every theme. */
export const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  weight: "variable",
  variable: "--font-assistant",
  display: "swap",
});

export const fontVariables = `${plex.variable} ${rubik.variable} ${frankRuhl.variable} ${assistant.variable}`;
