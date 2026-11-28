# 📋 Engineering Changelog — AeroShield AI (VayuMitra OS)

All notable architectural, security, testing, and accessibility milestones across PromptWars Virtual Cohort 1 (Challenge 6: Urban Air Quality Assistant).

---

## [3.0.0] — Strict TypeScript, Zero-Inline CSP & Automated Complexity Gates

### Code Quality & Modularity
- Migrated all application and test modules to strict **TypeScript (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`)** via `tsconfig.json`, `vite.config.ts`, and `vitest.config.ts`.
- Extracted multilingual dictionaries (`src/data/locales/`), diurnal advisory templates (`src/data/diurnalAdvisories.ts`), and deterministic AI fallback builders (`src/data/fallbackDefensePlan.ts`).
- Decomposed UI containers into crisp single-responsibility components (`AppModals`, `DesktopActionButtons`, `LanguageSwitcher`, `MobileNavDrawer`, `CadrCalculatorCard`, `JugaadProtocolCard`, `DosimetryCalculator`, `ResearchArticleCard`, `PromptLogDetail`, `SettingsProfileGrid`, `TimelineStepCard`).
- Enforced strict ESLint 9 (`typescript-eslint` + `jsx-a11y`) limits: `complexity <= 16`, `max-depth <= 3`, `max-params <= 4`, `@typescript-eslint/consistent-type-imports`, `@typescript-eslint/no-non-null-assertion`, and `--max-warnings=0`, plus Prettier formatting checks and MIT `LICENSE`.

### Security Hardening
- Eliminated all runtime inline CSS `style={{...}}` attributes across JSX and removed all `!important` overrides in `src/index.css`.
- Replaced dynamic HTML progress bars with inline SVG geometry in `TelemetryGrid.tsx`.
- Hardened `vercel.json` CSP (`style-src 'self' https://fonts.googleapis.com`) with **zero `'unsafe-inline'`** directives, alongside `Cross-Origin-Opener-Policy: same-origin` and `X-Permitted-Cross-Domain-Policies: none`.

### Testing & Accessibility
- Added `@vitest/coverage-v8` with enforced thresholds and expanded the TypeScript test suite to **6 suites / 46 tests (91.2% line coverage)**.
- Enhanced `useModalAccessibility.ts` with trigger focus restoration on dialog close, added polite `aria-live="polite"` navigation announcements, `@media (prefers-reduced-motion: reduce)` guards, and >= 4.5:1 dark modal contrast.

---

## [2.0.0] — Beginner-Friendly UX, Searchable Stations & Pre-Flight Auditor
- Replaced native `<select>` with searchable `CitySelector` (18 Indian and international stations + one-tap GPS auto-detect).
- Added zero-login daily check-in tracker (`useDailyChecklist` + `DailyDefenseChecklist`) calculating daily blocked PM2.5 and cigarette equivalents.
- Introduced capsule oval `FloatingBottomNav`, clickable logo Home navigation, and automated CLI pre-flight validator (`scripts/validate-submission.mjs`).

## [1.0.0] — Initial Release
- Initial React 19 launch of AeroShield AI (VayuMitra OS) featuring Open-Meteo Copernicus CAMS integration, Gemini 2.5 Flash protocol synthesis with offline fallback, CADR calculator, and Judges Live Prompt Inspector.
