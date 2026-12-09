/**
 * Site colour theme.
 * - "violet":   the original blue → violet brand.
 * - "ember":    neutral white pages, a true-black hero and a violet → magenta → orange gradient.
 * - "burgundy": warm cream pages and a wine → crimson → coral gradient (from mockup 1).
 * - "teal":     mint-white pages and a forest → emerald → mint gradient (from mockup 2).
 * - "emerald":  ivory pages, deep emerald and a gold accent (enhanced green).
 * Every colour comes from CSS variables in globals.css, so this one value
 * switches the whole site. In development a switcher (bottom right) previews the others.
 */
export const themes = ["violet", "ember", "burgundy", "teal", "emerald"] as const
export type SiteTheme = (typeof themes)[number]

export const siteTheme: SiteTheme = "emerald"

export const themeColors: Record<SiteTheme, string> = {
  violet: "#F7F7FD",
  ember: "#0A0A0C",
  burgundy: "#FBF6F1",
  teal: "#F7FBF9",
  emerald: "#FAF8F2",
}
export const themeColor = themeColors[siteTheme]
