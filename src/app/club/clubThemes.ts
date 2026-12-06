// Per-club colour themes, sampled from the HOSCA palette chart.
//  - dark:    Main Dark Fabric Background (page background)
//  - light:   Lighter Fabric Background (cards / content sections)
//  - heading: Headings colour
//  - onLight: readable text colour to use on top of `light`
export type ClubTheme = {
  dark: string;
  light: string;
  heading: string;
  onLight: string;
};

export const clubThemes: Record<string, ClubTheme> = {
  yavanika:   { dark: "#010101", light: "#DFEAEC", heading: "#641803", onLight: "#1a1a1a" },
  exousia:    { dark: "#311602", light: "#FFDFBE", heading: "#D47035", onLight: "#2a1608" },
  aria:       { dark: "#00212E", light: "#BCDFEE", heading: "#40CBFF", onLight: "#0a2833" },
  std:        { dark: "#00212E", light: "#D0D0D0", heading: "#BC1DB1", onLight: "#1a1a1a" },
  pixxel:     { dark: "#1E2428", light: "#C0C0C0", heading: "#DFEAEC", onLight: "#1a1a1a" },
  hoot:       { dark: "#022F25", light: "#B2E7DC", heading: "#00D9AC", onLight: "#0a2b22" },
  quiz:       { dark: "#201502", light: "#FFDFBE", heading: "#D47035", onLight: "#2a1c08" },
  syahi:      { dark: "#010101", light: "#DFEAEC", heading: "#1E2428", onLight: "#1a1a1a" },
  epicurean:  { dark: "#2C2202", light: "#FFDFBE", heading: "#C4A751", onLight: "#2a2208" },
  vincetroke: { dark: "#412803", light: "#C5BEB3", heading: "#BE995F", onLight: "#2a2016" },
  anime:      { dark: "#2C0703", light: "#D5B3A9", heading: "#EE4C1D", onLight: "#2a120e" },
  hexachrome: { dark: "#0D0230", light: "#C5C1CF", heading: "#FFDE59", onLight: "#1a1a2a" },
  ikkatt:     { dark: "#380803", light: "#C09C97", heading: "#D8D9A4", onLight: "#2a1210" },
};

// ---------- contrast helpers (WCAG relative luminance) ----------
function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Returns the first candidate that reaches `min` contrast on `bg`, else the best one. */
function pick(bg: string, candidates: string[], min: number): string {
  for (const c of candidates) if (contrast(c, bg) >= min) return c;
  return candidates.reduce((best, c) => (contrast(c, bg) > contrast(best, bg) ? c : best));
}

export type ResolvedTheme = ClubTheme & {
  /** heading/accent colour that stays readable on the dark background */
  accentOnDark: string;
  /** heading/accent colour that stays readable on the light background */
  accentOnLight: string;
  /** body text colour on dark */
  textOnDark: string;
  /** body text colour on light */
  textOnLight: string;
  /** text colour to place on a solid `accentOnDark` fill (buttons, chips) */
  onAccent: string;
};

export function resolveTheme(t: ClubTheme): ResolvedTheme {
  const accentOnDark = pick(t.dark, [t.heading, t.light, "#ffffff"], 4.5);
  const accentOnLight = pick(t.light, [t.heading, t.dark, t.onLight], 4.5);
  return {
    ...t,
    accentOnDark,
    accentOnLight,
    textOnDark: pick(t.dark, ["#F4F4F5", "#ffffff"], 7),
    textOnLight: pick(t.light, [t.onLight, "#111111", "#000000"], 7),
    onAccent: pick(accentOnDark, [t.dark, "#111111", "#ffffff"], 4.5),
  };
}
