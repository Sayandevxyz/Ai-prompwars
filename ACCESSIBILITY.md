# Accessibility Compliance (WCAG 2.2 Level AA) — ScamShield AI

- **Semantic Landmarks:** `<header>`, `<nav>`, `<main role="tabpanel">`, and `<footer>`.
- **Twin Representation:** Every native SVG (`ThreatRadarMap.tsx`, `Sparkline.tsx`) is marked `aria-hidden="true"` and paired with an `.sr-only` structured text equivalent.
- **Keyboard & Focus Visibility:** Skip-to-content link and high-contrast `:focus-visible` emerald outline.
- **Accessibility Modes & Multilingual RTL:** High-contrast toggle and automatic `dir="rtl"` + `.font-arabic` switching for Arabic.
