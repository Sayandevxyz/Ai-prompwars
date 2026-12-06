# 🛡️ ScamShield AI — Detect, Explain & Prevent Digital Scams

## Empowering everyday users, families, and seniors to identify phishing messages, fraudulent websites, fake offers, and social-engineering attempts through explainable AI and clear, actionable guidance.

ScamShield AI is a full-stack digital trust and scam-prevention platform built with React 19, TypeScript (strict), Tailwind CSS v4, Express 5, and server-side Google Gemini 3.1 Flash Lite (with automatic forensic heuristic fallback).

---

## 1. Problem Alignment
- **Detect Threats:** Multi-channel scam risk telemetry across Phishing Emails, SMS & WhatsApp Scams, Fraudulent Websites, Fake Offers, and Social Engineering.
- **Explain Clearly:** Transparent, itemized red-flag breakdowns highlighting matched trigger phrases (urgency coercion, OTP harvesting, disposable TLDs, lookalike domains) in plain language.
- **Prevent Scams:** Multi-layer Link & Website Inspector, Before-You-Click 5-step protocol, personal defense readiness calculator, and zero-cost defense playbook.
- **Empower Everyone:** Multilingual UI (EN, HI, AR with RTL, ES), WCAG 2.2 Level AA accessibility (`.sr-only` SVG twins, high-contrast mode), and community scam-watch advisories & pledges.

---

## 2. Main Application Modules
1. **Threat Telemetry Dashboard (`ThreatTelemetryDashboard.tsx`)** — Live scam risk index across 5 digital channels, native SVG Threat Radar Map, 7-hour signal sparklines, and interactive wave/takedown simulators.
2. **AI Scam Scanner & Explainer (`ScamScanner.tsx`)** — Paste any suspicious email, SMS, offer, or script (or load 1-click presets), select a vulnerability persona, and receive a risk score, itemized red flags, and actionable next steps via `POST /api/analyze-scam`.
3. **Link & Website Inspector AI (`WebsiteInspector.tsx`)** — Enter a suspicious URL and claimed brand for a 4-stage verification chain and 5-layer security audit table via `POST /api/inspect-url`.
4. **Defense Playbook & Readiness Calculator (`DefensePlaybook.tsx`)** — Interactive sliders benchmarking your active security controls against daily suspicious exposure, plus the 5-step verification protocol and zero-cost defense guides.
5. **Community Scam Watch (`CommunityHub.tsx`)** — Collective scams-blocked and funds-protected counters, multilingual emergency scam broadcast generator (`POST /api/scam-advisory`), active scam alerts, and community safety pledges.

---

## 3. Setup & Running Locally

```bash
# Install dependencies
npm install

# Configure environment variables (optional GEMINI_API_KEY or GROQ_API_KEY)
cp .env.example .env

# Terminal 1: Start Express 5 Backend Gateway (Port 3001)
npm run server:dev

# Terminal 2: Start Vite Frontend Dev Server (Port 5173)
npm run dev
```

### Verification Commands

```bash
npm run test:run   # Run all 5 Vitest suites
npm run lint       # Run Oxlint static analysis
npm run build      # Strict TypeScript check + Vite production bundle
```

---

## 4. Security & Accessibility
- **Zero-Trust AI Key Custody:** `GEMINI_API_KEY` / `GROQ_API_KEY` are executed strictly server-side in `server.ts`.
- **Perimeter Defenses:** Helmet CSP, dynamic CORS allowlist, 15 KB JSON limit, 30 req/min rate limiter, SHA-256 LRU cache (100 entries), and CWE-209 safe error handling.
- **WCAG 2.2 Level AA:** Semantic landmarks, `:focus-visible` emerald rings, skip-to-content link, assertive `role="alert"` banners, `.sr-only` text twins for all native SVGs, and RTL Arabic layout support.
