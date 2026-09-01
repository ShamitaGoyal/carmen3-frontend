# CARMEN UI Migration Guide — Ionic/Angular → React + Vite + Tailwind

**Scope of this document:** UI layer only. No backend, socket protocol, or business-logic
implementation details are specified here beyond the *shape* of data a screen needs to render
(props/mock fixtures). Wire the new app's data layer however you like (React Query, Zustand,
plain context, socket.io-client) — this guide only tells you what the UI must show and how it
must look/behave. CARMEN 3.0 UI Exploration v0.1: A standalone React/Vite prototype that demonstrates a data-driven patient interaction loop using mock session and prompt data, with reusable UI components for each supported prompt/input type.

**How to use this file:** it is written to be executed step by step by an agent (Claude Code or
otherwise) working in a fresh Vite + React + TypeScript + Tailwind repo. Section 0 is the
one-time project bootstrap. Section 1 is the design system (do this before any screen). Section 2
is the current-state UI inventory (ground truth, extracted from the live Angular/Ionic code).
Section 3 is the target React architecture. Section 4 is the screen-by-screen build spec — build
these in the listed order. Section 5 is a migration checklist / definition of done per screen.
Section 6 lists known bugs/inconsistencies in the current app that should be fixed, not carried
over, during the rebuild.

---



## 0. Project Bootstrap (do this once) (INSTEAD OF NPM THOUGH USE PNPM -> IGNORE THE NPM! USE PNPM!)

```bash
npm create vite@latest carmen-web -- --template react-ts
cd carmen-web
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Recommended additional libraries (all UI-adjacent, pick what fits):

- `clsx` — conditional className composition (replaces Angular `[ngClass]`/`[class.x]`).
- `zustand` — lightweight global state for session/user/settings (replaces Angular services
exposing signals — `Session`, `AppConfig`, `UiPreviewService` map naturally onto small stores).
- `framer-motion` — for the slide-up card animation, modal transitions, progress-bar
fills; or just hand-roll with CSS transitions/keyframes as the current app does.
- No Ionic equivalent is required — Ionic components (`ion-button`, `ion-item`, `ion-input`,
`ion-toast`, `ion-action-sheet`, `ion-modal`, `ion-spinner`, `ion-range`, `ion-segment`,
`ion-select`) must each be rebuilt as plain Tailwind-styled React components (see Section 3.3
for the mapping table). Do not pull in `@ionic/react` — the goal is to leave the Ionic
dependency behind entirely.
- Icons: current app uses **ionicons** (`cafe-outline`, `chevron-forward-outline`,
`checkmark-circle`, `play-circle-outline`, `arrow-back`, `list-outline`, `help-circle-outline`,
`lock-closed-outline`, `pause-circle-outline`, `wifi`, etc.) plus a handful of custom inline
SVGs (robot face avatar, brand mark, sparkle). Replace ionicons with **lucide-react** (closest
free icon set with equivalent outline style/coverage) — see the icon mapping table in Section
3.4. Keep the custom inline SVGs as-is (robot avatar, brand mark) — hand-author them as React
components.
- Fonts: the current app loads **no custom fonts** (system default only). The two in-repo PRDs
(`PRD-welcome-screen.md`, `PRD-session-home.md`) specify a new visual language using **Inter**
(body) + **IBM Plex Mono** (labels/eyebrows/timestamps) via Google Fonts. Adopt this for the
whole app, not just those two screens, so the app reads as one system — see Section 1.

Tailwind config: extend the theme with the design tokens in Section 1.2 rather than using
Tailwind's default palette/radius/font scale directly.

---



## 1. Design System

The current Angular app has **no real design system** — `src/theme/variables.scss` is empty, and
every page hardcodes its own grays (`#555`, `#1a1a1a`, `#a4a4a4`, `#d3d3d3`, `#9f9f9f`, `#4a4a4a`,
`#6e6e6e`, `#5b5b5b`, `#505050`, `#e0e0e0`, ...) plus Ionic's default color roles
(`primary`/`secondary`/`success`/`warning`/`danger`/`medium`). Two PRDs already sitting in this
repo (`PRD-welcome-screen.md`, `PRD-session-home.md`) define a proper token system for a redesign
of the Welcome and Home screens. **Adopt that token system as the app-wide design system** for
the whole migration, not just those two screens — it is the only coherent design language that
exists for this product, and reusing it keeps every screen visually consistent instead of
carrying forward the ad hoc grays.

### 1.1 Rationale — old vs. new per screen

For every screen below, Section 4 gives two things: (a) the **current** Ionic/Angular layout and
behavior (ground truth, so nothing is lost), and (b) how to **re-skin it** with the Section 1.2
tokens instead of copying the old grays 1:1. Functional behavior (states, interactions, data
shape) carries over; the flat gray Ionic look does not.

### 1.2 Design tokens (Tailwind config)

Add as CSS custom properties (so dark-mode overrides stay simple) and mirror into
`tailwind.config.js` `theme.extend`:

```css
/* src/styles/tokens.css */
:root {
  /* surfaces / text */
  --canvas: #FFFFFF;
  --ink: #0B0B0B;
  --ink-muted: #767676;
  --hairline: #EAEAEA;
  --hairline-soft: #F1F1F1;
  --accent-blue: #0099FF;   /* links / focus rings / selection ONLY — never a fill */

  /* brand */
  --teal-deep: #1F4B47;
  --teal-mid: #3A6B63;
  --sage: #E7F0EA;
  --sage-line: #CFE0D5;

  /* status: attention / "start here" */
  --amber: #E2894F;
  --amber-soft: #FBE7D6;
  --amber-ink: #A85A26;

  /* status: success / done */
  --success: #4C8F68;
  --success-soft: #E1EFE4;
  --success-line: #C7E1CE;

  /* status: locked / unavailable */
  --locked-bg: #F5F4F1;
  --locked-line: #E4E1D9;
  --locked-ink: #948B7C;

  /* radius */
  --r-xs: 4px; --r-sm: 6px; --r-md: 10px; --r-lg: 15px;
  --r-xl: 20px; --r-xxl: 30px; --r-pill: 100px; --r-full: 9999px;

  /* elevation */
  --shadow-card: 0 1px 2px rgba(11,11,11,.04), 0 8px 24px rgba(11,11,11,.05);
}
```

Dark mode: the current app follows `prefers-color-scheme` automatically (via Ionic's
`dark.system.css`). Reproduce that with a `@media (prefers-color-scheme: dark)` block that
inverts canvas/ink and darkens the status-soft tones — do this once tokens.css is stable; it is
not a blocker for the initial migration.

### 1.3 Typography

```css
/* index.html <head> */
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
```

Tailwind font families: `font-body` → `Inter, sans-serif`; `font-mono` → `'IBM Plex Mono', monospace`.

Reusable type-scale utility classes (author as Tailwind `@apply` classes or plain CSS, per
`PRD-welcome-screen.md` §3 and `PRD-session-home.md` §3):


| Class            | Weight/size/tracking                                 | Used for                          |
| ---------------- | ---------------------------------------------------- | --------------------------------- |
| `.h-eyebrow`     | mono 12px, `.1em` tracking, uppercase, `--ink-muted` | small caps labels above headlines |
| `.h-headline`    | 800 / 44px / `-1.8px` tracking                       | Welcome hero headline             |
| `.h-subhead`     | 500 / 22px / `-0.4px`, `--ink-muted`                 | Welcome supporting line           |
| `.h-page-title`  | 800 / 21px / `-0.6px`                                | topbar page titles                |
| `.h-greeting`    | 800 / 32px / `-1px`                                  | "Welcome, {name}!" on Home        |
| `.h-body-muted`  | 15px / `-0.15px`, `--ink-muted`                      | supporting body copy              |
| `.h-card-title`  | 700 / 18px / `-0.5px`                                | module/strategy card titles       |
| `.h-card-desc`   | 14px / `-0.1px`, `--ink-muted`                       | card descriptions                 |
| `.h-caption`     | 500 / 13px / `-0.13px`, `--ink-muted`                | small meta captions               |
| `.h-footer-link` | 600 / 15.5px / `-0.15px`                             | footer pill links                 |
| `.h-button`      | 700 / 15px / `-0.1px`, uppercase                     | CTA button label                  |


Rules carried over from the PRDs (apply app-wide, not just Welcome/Home):

- `--accent-blue` is reserved for links, focus rings, and selection — never a button/card fill.
- All primary buttons are pill-shaped (`--r-pill`); this is the one CTA shape for the whole app.
- Text is always either `--ink` or `--ink-muted` — no ad hoc grays.
- Every status is conveyed by **icon + text + color together**, never color alone (a real
accessibility requirement already called out in `PRD-session-home.md`, and worth enforcing on
every status affordance ported from the old app: home row checkmarks, strategy-card status
icons, admin voice/PIN states, etc.).

---



## 2. Current-State UI Inventory (ground truth)

This section is the definitive record of what the live Angular/Ionic app renders today —
extracted directly from the source. Treat it as the contract for "don't lose this behavior,"
independent of the re-skin in Section 1.

### 2.1 Stack & global setup

- Ionic 8 / Angular 20, `ionicons`, `socket.io-client`, `@capacitor-community/text-to-speech`.
Capacitor haptics/keyboard/status-bar/app plugins are installed but **unused** — do not port.
- No custom Ionic theme (`variables.scss` empty); dark mode via OS-level
`prefers-color-scheme` only, no manual toggle.
- One real global CSS variable with app-wide effect: `--carmen-text-scale` (set on
`document.documentElement`), used to scale the strategy-interaction prompt text
(`font-size: calc(2.2rem * var(--carmen-text-scale, 1))`). It is otherwise not wired to any
other screen despite a "Text Size" settings screen existing — **this is a gap to actually close
in the rebuild**, not a behavior to faithfully reproduce: apply the scale as a root-level CSS
variable multiplier so it affects all body text app-wide, not just one prompt bubble.
- `environment.adminPin` (hardcoded `'2468'`) gates the Admin panel — reproduce as a build-time
constant/env var in the new app, not as real auth.
- `environment.uiOnly` toggles a mock-data mode (`UiPreviewService.seedAll()`) that lets the whole
app run without a backend, redirecting `/` to a `/ui-preview` directory page. **Preserve this
concept in the new app** — it is exactly the kind of thing a UI-only migration needs: a mock
data provider + a `/ui-preview` (or `/dev`) directory route that lists every screen and every
strategy-interaction input-type scenario so the UI can be built/reviewed with zero backend.



### 2.2 Routes (current)


| Path                                                 | Screen                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------- |
| `/`                                                  | redirects → `/ui-preview` (dev mode) or `/server-connection`    |
| `/server-connection`                                 | connect to backend (IP/port form)                               |
| `/welcome`                                           | greeting + "Begin training"                                     |
| `/home`                                              | today's session (4 activity rows)                               |
| `/home-strategies`                                   | strategy grid + catalog                                         |
| `/strategy-interaction`                              | conversational activity screen (query-param driven)             |
| `/break`                                             | break duration picker                                           |
| `/break-session/:minutes`                            | active break timer                                              |
| `/help`                                              | settings menu (Text Size / Volume / Talking Speed)              |
| `/text-setting`, `/volume-setting`, `/speed-setting` | individual accessibility settings                               |
| `/settings`                                          | stub page, one "Admin" button                                   |
| `/admin-settings`                                    | PIN-gated TTS/voice admin panel                                 |
| `/progressbar`                                       | dev harness for the circular step-progress component            |
| `/ui-preview`                                        | dev-only directory of every screen + every interaction scenario |




### 2.3 Shared/reused pieces

- **Bottom nav** (`app-bottom-nav`): 2-segment footer, Home / Help, `activeTab` prop bolds the
current tab. Used on: help, text-setting, speed-setting, volume-setting, home-strategies,
strategy-interaction, break-session. **Home page does not use it** — it hand-rolls a near-
identical footer that also has icons (list-outline / help-circle-outline) where the shared
component has none. In the rebuild, unify these into one `BottomNav` component that always
shows icons (Section 6 flags this explicitly as a fix, not a thing to preserve as two variants).
- **"Break" button**: appears top-right on Home and strategy-interaction headers, and top-of-flow
on home-strategies/server-connection via the audio-unlock click pattern. Always: coffee cup
icon + "Break" label, pill/solid button, navigates to `/break` carrying forward whatever
context (`origin`, and on strategy-interaction also `strategyId`/`stateId`/etc.) is needed to
resume afterward.
- **Audio-unlock-on-click hack**: several first-interaction buttons (home-strategies card click,
server-connection "Connect", break "Start Break") fire a near-silent
(`volume: 0.01`) TTS or audio play call purely to satisfy mobile autoplay policy before the
real audio/TTS plays later. Reproduce conceptually in the new app: the first user gesture on
screens that will later need audio (break music, robot TTS) should "warm up" the Web Audio /
`speechSynthesis` API in that same click handler.
- **Loading/empty states**: `ion-spinner` + text ("Loading session...", "Loading profile...",
"Initializing robot strategy...") — rebuild as a single `Spinner` component with a message
prop, styled per Section 1.
- **Toasts**: bottom-anchored, color-coded (success=green, danger=red), 3s auto-dismiss, used for
connection results, save-settings results, session-init results. Rebuild as a small toast
system (a `useToast()` hook + a portal-rendered `Toast` component) — no need for a heavy
library, this app only ever shows one message at a time.
- **Action sheet** (break menu on strategy-interaction): bottom sheet with 3 options ("Pause and
Save", "Take a break", "Cancel"). Rebuild as a bottom-sheet/modal component (see Section 3.3
mapping) — on mobile it should feel like a native action sheet (slide up from bottom, cancel
dismisses).



### 2.4 Cross-cutting state shapes the UI reads (mock-fixture reference)

These are not implementation to port — they are the **shape of data the presentational
components need as props**. Use the current `ui-preview.mock.ts` scenarios as your literal mock
fixtures when building each screen in isolation (Storybook-style or via the `/ui-preview` route).

```ts
// Session (Home / Strategies)
type SectionKey = 'mindfulness' | 'review' | 'strategies' | 'homework';
type SectionStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';

interface SessionSection {
  name: string;
  status: SectionStatus;
  list?: StrategyListItem[]; // present on review/strategies/homework
}

interface StrategyListItem {
  _id: string;
  Name: string;                 // e.g. "CalendarSystems" — display via a "insert space before
                                 // capital" formatter, e.g. "Calendar Systems"
  Status: 'not_started' | 'in_progress' | 'completed' | 'paused' | 'skipped';
  Origin?: 'recommendation' | 'user_selected';
  ReviewedSessionDate?: string;
}

interface Session {
  _id: string;
  Sections: Record<SectionKey, SessionSection>;
}

// User / accessibility settings
interface UserData { PreferredName: string; /* ...other backend fields, UI only needs this */ }
interface AccessibilitySettings {
  textSizeScale: number;   // 0.85 | 1 | 1.2 | 1.4  (levels 1-4)
  speechVolume: number;    // 0.2 | 0.4 | 0.6 | 0.8 | 1 (levels 1-5)
  speechRate: number;      // 0.75 | 1 | 1.25 (slow/normal/fast)
}

// Strategy-interaction dynamic input (drives the @switch in Section 4.11)
type InputType =
  | 'DEFAULT' | '$YES/NO_INPUT' | '$MENU_INPUT' | '$TEXT_INPUT'
  | '$NUMBER_INPUT' | '$RADIO_INPUT' | '$COLOR_INPUT' | 'END_ACTIVITY';

interface InteractionPromptState {
  currentPrompt: string;        // may contain inline HTML markup
  inputType: InputType;
  responses?: string[];         // button/menu labels, when applicable
  menuOptions?: string[];       // $MENU_INPUT only
  radioScale?: number;          // $RADIO_INPUT only, e.g. 5
  colorPalette?: string[];      // $COLOR_INPUT only, hex values
  colorTraySlots?: number;      // $COLOR_INPUT only
  currentStateId: string;       // drives step-dot progress (greeting/motivation/.../conclusion)
  isWaitingForRobot?: boolean;
  delay?: number;               // seconds before auto-submitting '0' if no user response
  countdownSeconds?: number;    // conclusion-screen countdown
}
```

---



## 3. Target React Architecture
Patient tablet UI: renders session state, prompts, inputs, activities, and on-device speech from structured data received from the backend. The frontend should not hardcode strategy-specific dialogue or interaction flows.

Build the frontend around a data-driven interaction loop rather than hardcoded strategy screens. Create mock session/prompt data that follows the same WebSocket contract the real backend will provide. Build a generic prompt renderer that can display different prompt types, inputs, loading states, and responses from this mock data. Once the UI works against the mocks, replace the mock WebSocket with the real backend connection.


### 3.1 Folder structure

```
src/
  main.tsx
  App.tsx                     # <BrowserRouter> + route table
  styles/
    tokens.css                # Section 1.2
    type-scale.css            # Section 1.3 utility classes
    index.css                 # Tailwind directives + imports above
  routes/
    ServerConnection/
    Welcome/
    Home/
    HomeStrategies/
    StrategyInteraction/
      inputs/                 # one component per InputType variant (Section 4.11)
        DefaultButtons.tsx
        YesNoButtons.tsx
        MenuButtons.tsx
        TextInput.tsx
        NumberInput.tsx
        RadioScale.tsx
        ColorPicker.tsx
    Break/
    BreakSession/
    Help/
    TextSetting/
    VolumeSetting/
    SpeedSetting/
    Settings/
    AdminSettings/
    ProgressBarDemo/
    UiPreview/
  components/                 # shared, cross-route UI
    BottomNav.tsx
    BreakButton.tsx
    CircleProgressBar.tsx
    LinearStepProgress.tsx    # the dot-track bar from strategy-interaction — unify with
                               # CircleProgressBar per Section 6
    Spinner.tsx
    Toast.tsx / useToast.ts
    ActionSheet.tsx
    Modal.tsx
    PinGate.tsx
  ui/                         # low-level primitives (button, input, card, chip, range, segment)
    Button.tsx
    Input.tsx
    Card.tsx
    StatusChip.tsx
    Range.tsx
    Segment.tsx
    Select.tsx
  store/                      # zustand stores (UI-facing state only)
    sessionStore.ts           # mirrors `Session` service's signals
    userConfigStore.ts        # mirrors `AppConfig` (user, accessibility settings)
    mock/
      mockData.ts             # port of ui-preview.mock.ts — 
                              
  assets/
    images/strategies/*.png   # port as-is from src/assets/images/strategies
    break-assets/track001.mp3, volume_on.svg, volume_off.svg
    icons/robot-avatar.tsx, brand-mark.tsx  # inline SVGs as React components
```



### 3.2 Routing

`react-router-dom` `<Routes>` mirrors the table in Section 2.2 1:1, with two differences to fix
during migration (see Section 6): (1) `/strategy-interaction` should carry its context via a
typed navigation-state object instead of loose query params where practical (query params are
fine too — just keep the same fields: `section`, `type`, `strategyName`, `strategyId`,
`reviewedDate`); (2) attach a real "confirm before leaving" guard on `/strategy-interaction`
(React Router's `useBlocker`, or a `beforeunload` listener) — the current app has this logic
implemented (`CanLeave`/`beforeLeave()`) but never wires it to the route, so it silently never
runs. Fix that gap here rather than reproducing the bug.

### 3.3 Ionic → React/Tailwind component mapping


| Ionic component                                                        | React/Tailwind replacement                                                                                                                 |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `ion-header` / `ion-toolbar` / `ion-title`                             | `<header>` flex row, Tailwind `border-b`, `h-page-title` class                                                                             |
| `ion-content`                                                          | plain scrollable `<main>` / `<div>`                                                                                                        |
| `ion-footer`                                                           | plain `<footer>`                                                                                                                           |
| `ion-button`                                                           | `ui/Button.tsx` — variant props: `primary` (dark fill, pill), `outline`, `ghost`/`clear`, `danger`, `success`; `size` sm/md/lg; `disabled` |
| `ion-buttons`                                                          | plain flex container                                                                                                                       |
| `ion-icon`                                                             | `lucide-react` icon component (Section 3.4)                                                                                                |
| `ion-list` / `ion-item`                                                | `<ul>`/`<li>` or `<div role="list">`, Tailwind `divide-y`                                                                                  |
| `ion-card` / `ion-card-header` / `ion-card-title` / `ion-card-content` | `ui/Card.tsx`                                                                                                                              |
| `ion-grid` / `ion-row` / `ion-col`                                     | CSS Grid via Tailwind (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-*`)                                                             |
| `ion-input` (text/number/password)                                     | `ui/Input.tsx` wrapping `<input>`, floating-label variant                                                                                  |
| `ion-range`                                                            | `ui/Range.tsx` wrapping `<input type="range">` with snap steps                                                                             |
| `ion-segment` / `ion-segment-button`                                   | `ui/Segment.tsx` (pill-group of buttons, one active)                                                                                       |
| `ion-select` (popover)                                                 | `ui/Select.tsx` (native `<select>` styled, or a small custom popover listbox)                                                              |
| `ion-radio-group` / `ion-radio`                                        | custom `RadioScale.tsx` (Section 4.11) — a styled row of `<input type="radio">`                                                            |
| `ion-spinner`                                                          | `Spinner.tsx` — CSS `animate-spin` circle, `name` prop maps to visual variant (crescent/dots/bubbles)                                      |
| `ion-toast`                                                            | `Toast.tsx` + `useToast()` hook, portal-rendered, auto-dismiss timer                                                                       |
| `ion-loading`                                                          | full-screen `Modal.tsx` variant with a `Spinner` + message, blocking interaction                                                           |
| `ion-action-sheet`                                                     | `ActionSheet.tsx` — bottom sheet, slide-up transition, list of action buttons + cancel                                                     |
| `ion-modal`                                                            | `Modal.tsx` — overlay + centered box, used for break-session's return/continue prompt                                                      |
| `NavController.navigateForward` / `Router.navigate`                    | `useNavigate()` from react-router                                                                                                          |
| `routerLink`                                                           | `<Link to="...">`                                                                                                                          |
| `[disabled]`, `*ngIf`, `@if/@else`, `@for`, `@switch`                  | plain JS conditionals/`.map()`/ternaries in JSX                                                                                            |
| `ionViewWillEnter` / `ionViewWillLeave`                                | `useEffect` on mount/unmount (route-level component), or react-router's `useBeforeUnload`/`useBlocker` for the leave-guard case            |
| `[(ngModel)]`                                                          | controlled component (`value` + `onChange` state)                                                                                          |
| `CanDeactivate` guard                                                  | `useBlocker` (react-router v6.4+) or a custom `usePrompt` hook                                                                             |




### 3.4 Icon mapping (ionicons → lucide-react)


| ionicon                                 | lucide-react    |
| --------------------------------------- | --------------- |
| `cafe-outline`                          | `Coffee`        |
| `chevron-forward-outline`               | `ChevronRight`  |
| `checkmark-circle`                      | `CheckCircle2`  |
| `pause-circle` / `pause-circle-outline` | `PauseCircle`   |
| `play-circle` / `play-circle-outline`   | `PlayCircle`    |
| `time`                                  | `Clock`         |
| `arrow-back`                            | `ArrowLeft`     |
| `list-outline`                          | `List`          |
| `help-circle-outline`                   | `HelpCircle`    |
| `lock-closed-outline`                   | `Lock`          |
| `wifi`                                  | `Wifi`          |
| `hand-left-outline`                     | `Hand`          |
| `home-outline`                          | `Home`          |
| `grid-outline`                          | `LayoutGrid`    |
| `text-outline`                          | `Type`          |
| `volume-high-outline`                   | `Volume2`       |
| `speedometer-outline`                   | `Gauge`         |
| `bed-outline`                           | `BedDouble`     |
| `timer-outline`                         | `Timer`         |
| `chatbubbles-outline`                   | `MessageCircle` |
| `add-outline`                           | `Plus`          |
| `settings-outline`                      | `Settings`      |
| `refresh-outline`                       | `RefreshCw`     |




### 3.5 State management

Two small zustand stores are enough to mirror what the Angular services expose to the UI:

```ts
// store/sessionStore.ts — mirrors services/session.ts
interface SessionStore {
  currentSession: Session | null;
  strategies: StrategyListItem[];          // derived: Sections.strategies.list
  remainingStrategies: string[];           // derived: allAvailableStrategies minus current
  setSession: (s: Session) => void;
  refreshSession: () => Promise<void>;     // calls your data layer; UI only needs the resolved shape
}

// store/userConfigStore.ts — mirrors services/app-config.ts
interface UserConfigStore {
  userData: UserData | null;
  userName: string;                        // derived, falls back to 'Guest'
  textSizeScale: number;
  speechVolume: number;
  speechRate: number;
  setUserInfo: (u: UserData) => void;
  setTextSizeScale: (v: number) => void;   // also sets `document.documentElement.style
                                            // .setProperty('--carmen-text-scale', String(v))`
  setSpeechVolume: (v: number) => void;
  setSpeechRate: (v: number) => void;
}
```

Persist `textSizeScale`/`speechVolume`/`speechRate` to `localStorage` (same
`carmen_user_settings` key concept) so settings survive a refresh, matching current behavior.

---



## 4. Screen-by-Screen Build Spec

Build in this order — it follows the natural user flow and lets shared components (`Button`,
`Card`, `Spinner`, `BottomNav`, `Toast`) mature before the more complex screens need them.

For every screen below: **Current** describes the live Angular/Ionic behavior (don't lose this),
**Rebuild** tells you how to re-skin/restructure it with the Section 1 tokens and Section 3
component library.

### 4.1 Design tokens & primitives

Build `ui/Button.tsx`, `ui/Card.tsx`, `Spinner.tsx`, `BottomNav.tsx`, `Toast.tsx` first, styled
per Section 1. Every later screen only composes these.

### 4.2 Server Connection (`/server-connection`)

**Current:** header "Server connection"; centered card with a form (IP Address, Port —
floating-label inputs, both required); "Connect" button (disabled until valid) with a wifi icon;
in dev/uiOnly mode, an extra outline button "Preview all screens (no server)" → `/ui-preview`.
On submit: full-screen loading overlay ("Connecting to CARMEN..."), then a toast (success →
navigate to `/welcome`; failure → danger toast, stay on page).
**Rebuild:** `Card` centered in a `max-w-md` column, canvas background, tokens.css shadow. Inputs
use `ui/Input.tsx` with floating labels. Primary button pill-shaped, `--ink` fill. Keep the two
states (idle form / connecting overlay) exactly as-is — this is a good first screen because it
exercises `Input`, `Button`, `Toast`, and the full-screen loading `Modal` variant all at once.

### 4.3 Welcome (`/welcome`)

**Current:** no header. Loading state (spinner + "Loading profile..."). Loaded state: "Welcome,
{name}!" / "Are you ready to begin training today?" + large "Begin training" button (play icon).
**Rebuild:** replace with the full `PRD-welcome-screen.md` design — ambient blurred background
blobs (`aria-hidden`), 88px teal circular avatar with an inline robot-face SVG, eyebrow text
"GOOD TO SEE YOU", 44px headline with the user's name in `--teal-deep`, subheadline, pill CTA
button ("Begin Training", play icon, dark fill, hover lift respecting
`prefers-reduced-motion`), and an optional streak line ("{n}-day streak · Last session
{when}") — omit the streak line entirely on a user's first-ever session rather than showing
"0-day streak". Keep the two data-loading states (loading spinner → loaded content) from the
current app; just skin the loaded state per the PRD. Follow `PRD-welcome-screen.md` verbatim for
exact markup/CSS values (already React-component-shaped: it's one page component, no
Angular-specific ceremony to translate).

### 4.4 Home (`/home`)

**Current:** header "Home: Today's session" + Break button. Body: while session is loading, a
spinner ("Loading session..."); once loaded, one row per section in fixed order
(mindfulness → review → strategies → homework), each row = status indicator (✅ or empty ring) +
section name + Start/Continue button (label depends on `status === 'in_progress'`, disabled
when the section isn't eligible yet — see Section 2.4 `sectionEnabled` rule). Footer: "View All
Strategies" + "Help" buttons.
**Rebuild:** replace the flat list with the `PRD-session-home.md` design — a `SessionModuleCard`
component (reusable, props: `stepNumber`, `status: 'ready'|'locked'|'done'`, `title`,
`description`, `metaText`, `icon`, `buttonLabel`) rendered in a 2×2 grid (1-column under 720px).
Map the current `sectionEnabled`/`sectionComplete` logic onto the card's `status`:

- `status='locked'` when `!sectionEnabled(session, key)`
- `status='done'` when `sectionComplete(session, key)`
- `status='ready'` otherwise (eligible, not yet complete)

Keep every rule from Section 2.4 (review needs prior data, homework needs ≥1 completed strategy
today, strategies section ticks on ≥1 completed not all). Follow `PRD-session-home.md` §2–§5 for
exact card anatomy/status chips ("BEGIN HERE" / "NOT STARTED YET" / "DONE"), the greeting row with
avatar + progress bar (`completedCount / totalCount`), and the footer pill links. Wire
`handleSectionClick` routing exactly as today (Section 2.4/4.4 current behavior): `strategies` →
`/home-strategies`; mindfulness/review/homework → `/strategy-interaction` with the first
not-done item from that section's list (fallback to index 0), passing
`section, type, strategyName, strategyId, reviewedDate`. Break button → `/break` with
`origin=HomeSession`.

### 4.5 Home Strategies (`/home-strategies`)

**Current:** header "Strategies" + Break button. Intro copy. Responsive grid (1/2/3 columns) of
today's strategy cards: origin badge (✨ Recommended / 👤 Your Selection), status icon
top-right (color-coded by status), strategy image (`assets/images/strategies/{Name}.png`,
fallback `placeholder.png`), formatted title (insert spaces before capitals). Completed cards are
non-clickable. Below the grid: a "Show All Strategies" / "Hide Catalog" toggle; expanding reveals
the remaining-strategies catalog as visually distinct cards (grayscale/dashed border, un-
grayscale + lift on hover, slide-up-in animation) with a "Available in Catalog" badge; clicking
one selects it as a custom strategy for today. Bottom nav present, no tab highlighted.
**Rebuild:** keep this structure; re-skin cards with `Card`/`StatusChip` from Section 1 (rounded
`--r-xl`, `--shadow-card`), badges using `--amber`/`--success`/token colors instead of Ionic
`rgba(var(--ion-color-*))`. Preserve: the name-formatting regex, the origin badge logic, the
status→icon/color mapping (`completed`→success check, `paused`→amber pause, `in-progress`→teal
play, default→muted clock), the slide-up keyframe on catalog reveal, and the audio-unlock click
on card tap before navigating to `/strategy-interaction`.

### 4.6 Strategy Interaction (`/strategy-interaction`)

This is the most complex screen — the core "conversation with CARMEN" state machine. Build it
last among the core flow screens, after all `ui/` primitives exist.

**Current — layout, top to bottom:**

1. Header: dynamic title (`strategyName`), Break button (disabled while waiting/starting).
2. Custom step progress bar: a track + animated fill + 5 dots, current step derived from a
  state-id substring match (`greeting`→1, `motivation`→2, `survey`→4, `conclusion`→5,
   else→3 "Activity"). Optional fade-in countdown text row under the header
   ("Finishing strategy in Ns...").
3. Body — one of two modes:
  - **Skip-prompt mode** (mindfulness/review only): a prompt bubble with dynamic skip copy +
   Skip/Continue buttons.
  - **Main mode**: starting state (spinner "Initializing robot strategy..."), else a prompt
  bubble (`innerHTML`, font scales with `--carmen-text-scale`) followed by one of 7 response
  widgets selected by `inputType` (see table below), or a "Processing..." waiting indicator.

**Response widgets (**`inputType` **→ UI):**


| `inputType`     | Current UI                                                                                                                                               | Rebuild as                                      |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `DEFAULT`       | optional Back (medium) + Continue (secondary)                                                                                                            | `inputs/DefaultButtons.tsx`                     |
| `$YES/NO_INPUT` | Yes (success/green) + No (danger/red)                                                                                                                    | `inputs/YesNoButtons.tsx`                       |
| `$MENU_INPUT`   | vertical stack of full-width buttons, one per option                                                                                                     | `inputs/MenuButtons.tsx`                        |
| `$TEXT_INPUT`   | text field + Submit, Enter submits                                                                                                                       | `inputs/TextInput.tsx`                          |
| `$NUMBER_INPUT` | number field + Submit, Enter submits                                                                                                                     | `inputs/NumberInput.tsx`                        |
| `$RADIO_INPUT`  | horizontal 1..N radio row with "Neutral" mid-label, custom-styled dots (30px ring, 16px fill-in dot on select) + Submit                                  | `inputs/RadioScale.tsx`                         |
| `$COLOR_INPUT`  | two-step: circular color-swatch palette (active swatch scales+glows) → tap tray slots to fill with active color; Submit disabled until every slot filled | `inputs/ColorPicker.tsx`                        |
| `END_ACTIVITY`  | renders nothing (completion is driven by the conclusion countdown, not a button)                                                                         | same — no widget, just let the countdown finish |


1. Footer: shared `BottomNav`.

**Behaviors to preserve exactly:**

- TTS: speak every incoming prompt using the user's `speechRate`/`speechVolume`/preferred voice;
fire one near-silent speak call on mount as the audio-unlock gesture.
- Auto-response countdown: if a prompt has no responses and a positive delay, count down and
auto-submit `'0'` at zero.
- Conclusion countdown: when the state id contains "conclusion" and a timeout is set, show
ticking "Finishing strategy in Ns..." text, then "See you soon!", then complete the activity.
- Break menu (action sheet), 3 options: "Pause and Save" → pause + navigate home; "Take a break"
→ pause (no nav) + navigate to `/break` carrying full resume context
(`strategyId, stateId, strategyName, section, type, reviewedDate`); "Cancel".
- Leave-guard: confirm/pause-before-leaving whenever the user navigates away mid-activity (see
Section 3.2 fix — wire this for real in the new app, it's broken/unwired in the current one).
- Redirect to `/home-strategies` immediately if the page is entered with no `strategyName`.
- Completion routing: `/home-strategies` if this was a `strategy` activity, else `/home`.

**Rebuild notes:** re-skin the prompt bubble as a rounded card on `--canvas` with `--hairline`
border; the step progress can adopt the `CircleProgressBar` component (Section 4.14) instead of
the current linear dot-track, per the Section 6 unification note — pick one progress-indicator
pattern and use it everywhere (Home's greeting progress bar can stay a simple linear bar since
it represents "modules completed," but the in-activity step tracker and the `/progressbar` demo
component should converge on one visual language).

### 4.7 Break (`/break`)

**Current:** header "Break" (back to home). 2×2 grid of duration buttons (1 hour/30/10/5 min,
skeuomorphic pressed-key style), selecting one reveals a fixed-position "Start Break" button.
Starting a break unlocks the shared break-audio element (as part of the click gesture) and
navigates to `/break-session/{minutes}` carrying forward the same resume context received on
entry (`origin, strategyId, stateId, strategyName, section, type, reviewedDate`).
**Rebuild:** re-skin the duration tiles as a `Segment`-like button group (pill shapes, `--ink`
fill when selected, `--hairline` border otherwise) rather than the old skeuomorphic box-shadow
look. Keep the two-step reveal (pick duration → Start Break appears) and the audio-unlock-on-
click behavior.

### 4.8 Break Session (`/break-session/:minutes`)

**Current:** header "Break {minutes} minutes" (back button = `goBack()`, not plain routerLink —
it tears down timer/audio first). Floating volume-control pill (mute toggle with custom SVG
icon, +/- circular buttons) fixed to the vertical-center-right of the screen. Large timer card
(`HH : MM : SS`, hours hidden if 0). Two action buttons: "Return to session" (context-aware:
back to strategy-interaction / home-strategies / home depending on `origin`), "Session Summary"
(always → `/home-strategies`). At timer-zero, a modal overlay asks "Return to practice or
continue with your break?" with two full-width buttons. Background music loops via a shared
singleton `<audio>` element; volume/mute apply directly to it; timer and audio both torn down on
unmount/navigate-away.
**Rebuild:** keep this exact behavior. Re-skin the volume pill and timer card with tokens
(rounded `--r-xl`, `--shadow-card`), swap the custom volume SVGs for `lucide-react`'s
`Volume2`/`VolumeX`. Use `Modal.tsx` for the end-of-timer prompt.

### 4.9 Help (`/help`)

**Current:** header with only a Back button (no title). Centered column: "Help" title, "What
would you like help with?" question, three stacked full-width buttons (Text Size / Volume /
Talking Speed) navigating to the respective setting screens. Bottom nav with `help` tab active.
Note the current app renders the question text white-on-white in light mode (a real bug — see
Section 6) — do not reproduce; use `--ink`/`--ink-muted` and it will render legibly in both
themes.
**Rebuild:** straightforward — `Card`-less centered stack, pill buttons with `--ink` fill
(matching the CTA style established on Welcome), `BottomNav activeTab="help"`.

### 4.10 Text Size / Volume / Talking Speed settings

**Current (Text Size):** back-to-help header; title; 4 selectable "Aa" tiles at increasing sizes
(skeuomorphic pressed-key look, selected = dark fill + white text); live preview line whose font
size updates with the selection; persists a `textSizeScale` (0.85/1/1.2/1.4).
**Current (Volume):** back-to-help header; title; a bar-chart-style level picker (5 ascending
bars, `−`/`+` icon buttons on either side, "Quietest"/"Loudest" end labels); persists
`speechVolume` (0.2 steps).
**Current (Talking Speed):** back-to-help header; title; 3 flat "keyboard-key" buttons
(Slow/Normal/Fast, no hover/ripple animation by design); persists `speechRate`
(0.75/1/1.25).
**Rebuild:** keep all three interaction patterns (they're good, accessible, large-tap-target
patterns) but reskin with tokens instead of the flat grays — selected state = `--ink` fill /
white text, unselected = `--hairline-soft` background / `--ink` text, consistent pill or
`--r-md` corners across all three instead of each screen inventing its own radius. Also: make
`textSizeScale` actually apply the CSS multiplier at the document-root level (see Section 2.1) so
this setting visibly affects the whole app, not just one prompt bubble — this is a real
functional improvement to include in the rebuild, not scope creep, since the current behavior is
clearly an unfinished wiring gap.

### 4.11 Settings (`/settings`)

**Current:** near-empty stub — one small "Admin" button navigating to `/admin-settings`.
**Rebuild:** keep as a stub unless product wants more here; give it the same header/back pattern
as other settings screens for consistency, styled per tokens.

### 4.12 Admin Settings (`/admin-settings`)

**Current:** icon-only back button + "Admin" title. PIN gate first (lock icon, numeric password
input, Enter-to-submit, error message on wrong PIN, "Unlock" button disabled until input is
non-empty) — compares against a hardcoded PIN. Once unlocked: a range slider for CARMEN's speech
rate (0.5–1.5 step 0.1, "Slow"/"Fast" end labels), a 3-way segment for content level
(high/normal/low), a select/popover for TTS voice (filtered to en-US voices), a "Preview voice"
button (disabled until a voice is chosen) that speaks a sample line, and a "Save settings" button
(disabled while saving). Re-locks every time the screen is left/re-entered.
**Rebuild:** `PinGate.tsx` (reusable — lock icon, numeric input, error state, unlock button) +
`ui/Range.tsx` + `ui/Segment.tsx` + `ui/Select.tsx`, all token-styled. Keep the re-lock-on-leave
behavior (reset PIN state whenever the route unmounts).

### 4.13 Progress Bar demo (`/progressbar`)

**Current:** dev harness — renders `CircleProgressBar` with Prev/Next buttons to step through
`current` against a fixed `total`. Not part of the real user flow.
**Rebuild:** keep as a dev-only route (or fold into a Storybook-style page under `/ui-preview` —
see Section 4.14). `CircleProgressBar` props: `total`, `current`; connector bars between steps
(`active` once `i <= current`); step circles: completed (filled dark), current (lighter fill +
halo ring), upcoming (white fill, gray border).

### 4.14 UI Preview / dev directory (`/ui-preview`)

**Current:** dev-only launcher listing every real screen (with an icon + label, seeds mock data
and navigates on click) plus a second list of the 8 `strategy-interaction` input-type scenarios
(default/yesno/menu/text/number/radio/color/waiting), each showing its sample prompt text.
**Rebuild:** keep this concept — it is the single most useful tool for building/reviewing the UI
without a backend. Port `STRATEGY_PREVIEW_SCENARIOS`/`MOCK_SESSION`/`MOCK_USER` verbatim into
`store/mock/mockData.ts` (shapes given in Section 2.4) and keep this route as the entry point for
manual QA of every screen and every response-widget variant.

---



## 5. Per-Screen Definition of Done

For each screen migrated, confirm:

- [ ] All states from the "Current" description render correctly with mock data (loading,
  ```
  empty/first-time, populated, disabled/locked, error/toast).
  ```
- [ ] Colors/spacing/radius come from Section 1.2 tokens — no hardcoded hex outside `tokens.css`.
- [ ] Typography uses the Section 1.3 scale classes, Inter + IBM Plex Mono loaded.
- [ ] Icons are `lucide-react` per the Section 3.4 mapping (or an intentionally kept custom SVG).
- [ ] Buttons/inputs/cards are the shared `ui/` primitives, not one-off styled elements.
- [ ] Navigation targets match Section 2.2/4.x exactly, including any context carried via
  ```
  query params or route state.
  ```
- [ ] Responsive behavior matches (grid collapses to 1 column under the documented breakpoint;
  ```
  no horizontal scroll; tap targets stay ≥44px).
  ```
- [ ] Any known bug from Section 6 tied to this screen is fixed, not reproduced.
- [ ] Screen is reachable from the `/ui-preview` dev directory with realistic mock data.

## 5.1 Frontend development: data-driven UI and mock interaction loop

The frontend should be built around the same prompt/response contract that will eventually be provided by the backend, rather than hardcoding individual strategy screens and dialogue into React components.

During initial UI development, the frontend will use a local mock session and mock prompt data that follows the production API/WebSocket message shapes. This allows the complete patient interaction loop to be developed and reviewed before the backend is available.

The development loop should be:

```text
Mock session data
        ↓
Generic React prompt renderer
        ↓
Patient interaction
        ↓
Mock response
        ↓
Next prompt
        ↓
Next UI state
```

The mock data should include representative scenarios for all frontend interaction types, including:

* Text/instruction prompts
* Yes/no responses
* Multiple-choice responses
* Text input
* Number input
* Color selection
* Waiting/speaking states
* Loading states
* Pause/resume
* Connection errors
* Session completion

Strategy-specific dialogue should live in mock data rather than inside individual React screens. Components should receive structured prompt data and render the appropriate UI based on the prompt type.

For example, the UI should conceptually receive:

```ts
{
  type: "prompt",
  step_id: "rp_ask",
  text: "Do you have a routine place for your keys?",
  input: "yesno"
}
```

and render the appropriate prompt/response interface.

This makes the frontend independent of the backend during UI development and ensures that connecting the real WebSocket later primarily replaces the data source rather than requiring the UI to be rebuilt.

A dedicated `/ui-preview` development route should expose the available mock scenarios so every prompt type and UI state can be manually reviewed without requiring the backend, database, or robot.


---



## 6. Known Issues to Fix During the Rebuild (do not carry these forward)

1. **Home's bespoke footer vs. shared** `BottomNav` — Home hand-rolls a near-identical footer
  with icons; the shared component has none. Rebuild: one `BottomNav`, always with icons, used
   everywhere including Home.
2. `break-session` **passes** `activeTab="help"` **to the bottom nav** — almost certainly a copy-paste
  default, not intentional; it should probably have no active tab (or "home"), matching the
   other mid-flow screens.
3. `--carmen-text-scale` **only affects one element** (the strategy-interaction prompt bubble)
  despite a whole "Text Size" settings screen implying an app-wide effect. Rebuild: apply the
   scale as a root-level multiplier on base font size so it genuinely affects the whole app.
4. **The "pause progress before leaving" guard is implemented but never attached to its route** —
  `CanLeave`/`saveProgressGuard` exists but isn't wired into the router config. Rebuild: use
   `useBlocker` (or equivalent) and actually attach it to the strategy-interaction route.
5. **Help screen's question text is white text with no dark background set on that screen** —
  invisible in light mode. Rebuild: use `--ink`/`--ink-muted`, verified legible in both themes.
6. **Two visually different progress-indicator components exist** (`CircleProgressBar` vs. the
  inline linear dot-track in strategy-interaction) for conceptually the same "step N of M" idea.
   Rebuild: converge on one pattern; use it in both places.
7. `.welcome-box`**/**`.break-button` **styles are duplicated** in both a page-scoped stylesheet and
  the global stylesheet (with a conflicting margin `!important` in the global copy). Not
   applicable once componentized in React/Tailwind — just don't reintroduce duplicate/conflicting
   global overrides for classes that are actually scoped to one component.
8. `Settings` **is a near-empty stub** with just an "Admin" link, duplicating a role `Help`
  already serves as a settings entry point. Decide during rebuild whether `Settings` should
   simply be removed in favor of surfacing "Admin" from `Help`, or fleshed out — don't carry the
   stub forward unchanged without a decision.
9. **Dead/commented-out code paths** existed in the Angular templates (an alternate "CARMEN is
  ready" screen, a legacy `speak_old` TTS path, a commented-out `END_ACTIVITY` finish button,
   unused `.catalog-divider` CSS with no matching markup). None of these need to exist in the new
   codebase — they're noted here only so nothing is accidentally "restored" from old comments.
10. **Missing strategy images** — `MindfulnessExercises` and `EvaluatingCostsAndBenefits` have no
  dedicated PNG and always fall back to `placeholder.png`. Either source real artwork for these
    two during the rebuild or keep the same graceful fallback-image pattern (`onError` →
    placeholder) so a missing asset never breaks the layout.

---



## 7. Execution Checklist for an Agent Running This Migration

Work through this in order; each step assumes the previous ones are done and verifiable by
running the dev server and looking at `/ui-preview`.

1. [ ] Bootstrap the Vite project (Section 0). Install Tailwind, react-router-dom, clsx,
  zustand, lucide-react.
2. [ ] Add `styles/tokens.css` and `styles/type-scale.css` (Section 1.2–1.3); load Inter + IBM
  Plex Mono in `index.html`; wire both stylesheets into `styles/index.css` alongside
       Tailwind's `@tailwind base/components/utilities`.
3. [ ] Build the `ui/` primitives (Button, Card, Input, Range, Segment, Select, StatusChip) and
  the shared `components/` (Spinner, Toast+useToast, Modal, ActionSheet, BottomNav,
       BreakButton, CircleProgressBar). Verify each in isolation (a throwaway `/kitchen-sink`
       route is fine, or start `UiPreview` early and add to it as you go).
4. [ ] Port mock fixtures into `store/mock/mockData.ts` from Section 2.4's shapes (mirror the
  real `ui-preview.mock.ts` content: `MOCK_USER`, `MOCK_SESSION`, and all 8
       `STRATEGY_PREVIEW_SCENARIOS`).
5. [ ] Create `store/sessionStore.ts` and `store/userConfigStore.ts` per Section 3.5, backed by
  the mock fixtures by default (swap in real data-fetching later — out of scope here).
6. [ ] Set up `App.tsx` routing per Section 2.2, and build `routes/UiPreview` first among actual
  screens — it gives you a working nav hub to click into everything else as you build it.
7. [ ] Build screens in the Section 4 order (4.2 → 4.13): Server Connection, Welcome, Home, Home
  Strategies, Strategy Interaction (with all 7 input widgets), Break, Break Session, Help,
       the three accessibility settings screens, Settings stub, Admin Settings, Progress Bar
       demo.
8. [ ] For each screen, run through the Section 5 Definition of Done before moving on.
9. [ ] Apply every fix in Section 6 as you touch the relevant screen — do not defer them to a
  cleanup pass.
10. [ ] Final pass: verify responsive breakpoints (mobile widths ≈375px, tablet ≈768px, desktop
  ≈1200px+) on every screen, verify keyboard focus visibility on every interactive element,
        and verify dark mode (via OS `prefers-color-scheme`) doesn't break contrast anywhere.

---



## Appendix: PRD References 

**THESE DOCUMENTS WON'T BE PROVIDED SO GO BASED OFF OF ANOTHER DEISGN CHOICE OR JUST MAKE UP YOUR OWN. THESE PRDS AGAIN WON'T BE RPOVIDED.**

Two PRDs already in this repository define the target visual/interaction design in full detail
for the two screens where the redesign is furthest along — read them in full before building
those screens, and treat their conventions (tokens, type scale, "status = icon + text + color")
as the template for every other screen's re-skin:

- `PRD-welcome-screen.md`
- `PRD-session-home.md`

