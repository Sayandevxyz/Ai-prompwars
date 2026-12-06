# Architecture Decisions — ScamShield AI

- **ADR-001 (Same Dark Glass Frontend Design System):** Retained `#020817` canvas, `#0f172a` cards, emerald/teal/sky/amber/red severity tokens, and 5-tab accessible shell for zero friction.
- **ADR-002 (Hybrid AI + Deterministic Forensic Fallback):** Server-side Gemini 3.1 Flash Lite / Groq calls fall back cleanly to deterministic forensic scam & URL analyzers so every feature works reliably offline or without an API key.
- **ADR-003 (Zero-Trust Backend Gateway):** All AI calls, validation, rate limiting, and SHA-256 LRU caching run on Express 5.
