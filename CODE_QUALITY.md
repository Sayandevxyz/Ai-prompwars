# Code Quality — ScamShield AI

- **Strict TypeScript:** `strict`, `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, and `noUnusedParameters` enabled in `tsconfig.json`.
- **Modular Architecture:** Pure compute functions (`src/lib/compute/`), domain hooks (`src/hooks/`), memoized views (`src/components/`), and Express 5 backend modules (`server/`).
- **Static Analysis:** Oxlint configured via `.oxlintrc.json` with `--deny-warnings`.
