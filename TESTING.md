# Testing Strategy — ScamShield AI

Run `npm run test:run` (Vitest + JSDOM + Testing Library) to verify all 5 test suites:
1. `src/test/scamScoring.test.ts` — Composite risk scoring, coercion wave evaluation, defense readiness, and community impact math.
2. `src/test/inspector.test.ts` — URL structural heuristics (HTTPS, raw IP, disposable TLDs, lookalikes, `@` obfuscation).
3. `src/test/api.test.ts` — Backend validators, SHA-256 cache hashing, scam scanner service, URL inspector service, and advisory generator.
4. `src/test/rendering.test.tsx` — Semantic landmarks, 5-tab navigation, and `.sr-only` SVG twin representation.
5. `src/test/dom.test.tsx` — Interactive tab switching and community safety pledge toggling.
