# Security Architecture — ScamShield AI

- **Server-Side AI Custody:** API keys (`GEMINI_API_KEY` / `GROQ_API_KEY`) are never bundled into client code.
- **Helmet Strict CSP & CORS Allowlist:** Configured in `server/middleware.ts`.
- **Payload & Rate Limiting:** 15 KB JSON cap and 30 requests/minute per IP on AI endpoints.
- **Input Sanitization:** All incoming text, URLs, channels, and personas are validated and stripped of control characters in `server/validators.ts`.
- **CWE-209 Safe Error Handling:** Internal stack traces are logged server-side only; clients receive generic `{ error: 'Internal Server Error' }`.
- **Per-User Firestore Isolation:** Enforced in `firestore.rules`.
