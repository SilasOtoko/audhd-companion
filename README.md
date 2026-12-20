# AuDHD Companion

A companion app for AuDHD adults, built around the functional mode / survival mode idea from *The AuDHD Survival System* by Sage Collins.

- **Functional mode:** full tools for setup, a gentle to-do list, and pre-decisions.
- **Survival mode:** a calm, stripped-down screen with bare-minimum life tasks, recovery ideas, and things already decided.

One button at the bottom of the screen switches modes. Everything is saved in the browser on this device (no accounts yet).

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

- `src/lib/types.ts` — the saved data shape
- `src/lib/store.ts` — localStorage store and actions (mode, life-task checks)
- `src/components/AppShell.tsx` — picks the mode layout and sets the palette
- `src/components/ModeToggle.tsx` — the one-tap mode switch
- `src/components/SurvivalHome.tsx` — survival mode screen
- `src/components/FunctionalHome.tsx` — functional mode home
- `src/components/Onboarding.tsx` — first-run care kit setup (each step skippable)
- `src/components/ListStep.tsx` — pick-or-type list editor used by onboarding
- `src/app/dev/onboarding/` — dev-only preview of any setup step: `/dev/onboarding?step=about` (add `&as=editing` for the editing view)
- `src/components/OptionalListEditor.tsx` — page for an optional list; used by `/recovery` (RecoveryEditor) and `/energy-drains` (EnergyDrainsEditor), linked from functional home
- `src/components/QuoteCard.tsx` — quote card: a specific quote, or a random one from `src/data/quotes.ts`

## Build order

1. ~~Scaffold, browser storage~~
2. ~~Mode switch and the two layouts~~
3. ~~Survival mode screen~~
4. ~~Onboarding: life tasks, recovery activities, energy drains, first to-do list (each step skippable)~~
5. Gentle to-do list with the suggestion screen and shuffle
6. Pre-decisions, shown on the survival screen
