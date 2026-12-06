# Problem Alignment — AI Scam Shield

**Challenge:** Build an AI-powered solution that can identify and assess digital scams such as phishing messages, fraudulent websites, fake offers, suspicious emails, and social-engineering attempts. The solution should explain why content appears risky and help users make safer decisions through clear, actionable guidance.

| Requirement | Implementation Module | Verification |
|---|---|---|
| Identify phishing emails, SMS, fake offers & social engineering | `ScamScanner.tsx` + `POST /api/analyze-scam` + `server/aiService.ts` | `src/test/api.test.ts` |
| Assess fraudulent websites & suspicious links | `WebsiteInspector.tsx` + `POST /api/inspect-url` + `server/urlAiService.ts` | `src/test/inspector.test.ts` |
| Explain why content appears risky in plain language | `RiskBreakdownList.tsx` & `SecurityCheckTable.tsx` | `src/test/rendering.test.tsx` |
| Clear, actionable safety guidance & prevention | `DefensePlaybook.tsx`, `VerificationChecklist.tsx`, `DefenseTipsGrid.tsx` | `src/test/scamScoring.test.ts` |
| Empower families & communities | `CommunityHub.tsx` + `POST /api/scam-advisory` + EN/HI/AR/ES i18n | `src/test/dom.test.tsx` |
