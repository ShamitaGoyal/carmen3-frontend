# CARMEN 3.0 — Web UI

React + Vite + TypeScript + Tailwind rebuild of the CARMEN patient tablet UI, migrated off
Ionic/Angular per `../UI-MIGRATION-GUIDE.md`.

## Getting started

```bash
pnpm install
pnpm dev       # http://localhost:5173, redirects to /mode
```

`/` lands on `/mode`. **Dev Mode** opens `/ui-preview` — every screen and every
strategy-interaction input-type scenario (yes/no, menu, text, number, radio, color, waiting),
all backed by mock data in `src/store/mock/mockData.ts`. No backend is required to build or
review the UI. **Server Connection Mode** opens `/server-connection` to test against a live backend.

## Structure

- `src/ui/` — low-level primitives (Button, Card, Input, Range, Segment, Select, StatusChip).
- `src/components/` — shared cross-route UI (BottomNav, Toast, Modal, ActionSheet, Spinner,
  BreakButton, CircleProgressBar, PinGate, PageHeader).
- `src/routes/` — one folder per screen, matching the route table in the migration guide §2.2.
- `src/store/` — zustand stores (`sessionStore`, `userConfigStore`) mirroring the old app's
  `Session`/`AppConfig` services; `store/mock/` holds the mock session/user/scenario fixtures.
- `src/lib/` — types, formatting helpers, session-eligibility rules, TTS/audio-unlock helpers.
- `src/styles/tokens.css`, `src/styles/type-scale.css` — the app-wide design system (§1 of the
  migration guide).

## Notes

- `UI_ONLY` in `src/lib/env.ts` mirrors the old `environment.uiOnly` flag — currently `true`, so
  screens can run on mock data. `/` always redirects to `/mode`; pick Server Connection Mode
  when a real backend/WebSocket connection is wired in.
- Real strategy artwork isn't in this repo yet — `src/lib/format.ts#strategyImageSrc` points at
  `/public/images/strategies/{Name}.png`; missing files fall back to `placeholder.svg` via
  `onError`, so nothing breaks the layout in the meantime.
- Known issues from the old app (bespoke Home footer, unwired leave-guard, white-on-white Help
  text, etc.) are fixed per Section 6 of the migration guide, not carried forward.
