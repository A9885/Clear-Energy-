# Clear Energy — 3-App Take-Home

A monorepo containing three React Native apps (Customer, Driver, Admin) sharing a common `@clear-energy/shared` package for types, API client, UI components, and mappers.

## Setup

```bash
npm install                              # from repo root
npx json-server mock-api.json --port 4000  # mock backend
cd apps/customer && npx expo start         # or /driver or /admin-mobile
```

> **Note:** If testing on a physical device, update `BASE_URL` in
> `packages/shared/src/api/client.ts` to your machine's LAN IP.

## Architecture

```
packages/shared/
├── types/         # Order, TripStop, PendingAction — match openapi.yaml exactly
├── api/           # typed fetch wrapper with abort + idempotency-key
├── utils/
│   ├── mappers.ts # mapOrderToCardModel, mapTripToCardModel, mapPendingActionToCardModel
│   └── formatPrice.ts
└── components/
    ├── OrderCard.tsx   # renders a CardModel — no API-specific logic
    └── StateView.tsx   # shared loading / error / empty states
```

Each backend endpoint returns a **different shape** (Order has a nested `sku` object;
TripStop has `seq`/`etaMin`/`distanceKm`; PendingAction has `category`/`summary`/`ageMinutes`).
Rather than forcing them into one type, I wrote three mapper functions that normalise
each shape into a shared `CardModel` — so one `<OrderCard />` renders all three.

## Tech Choices

| Choice | Reasoning |
|--------|-----------|
| **npm workspaces** | Three apps is small enough that Turborepo/Nx adds more config than value |
| **Expo managed** | Fastest way to get running on Android — no native build toolchain needed |
| **TanStack Query v5** | Gives me loading/error/empty states, abort-on-unmount, and caching for free |
| **Adapter pattern** | Keeps OrderCard dumb; all per-entity logic lives in pure mapper functions |
| **Vitest** | Runs formatPaise tests in ~100ms without React Native jest config |

## What I Scoped Out

- Auth — hardcoded IDs (`c-001`, `d-101`, `a-201`) as the brief specifies
- Real backend — json-server is enough for the demo
- Pixel-perfect mockup parity — focused on architecture + data correctness over polish
- Pull-to-refresh — would add with `onRefresh` on FlatList

## What I'd Add With More Time

- **orval codegen** — derive types from openapi.yaml instead of hand-writing them
- **Pull-to-refresh** + optimistic updates for the admin action buttons
- **Storybook** — snapshot-test OrderCard in all three modes
- **Maestro** — E2E test each happy path on Android emulator

## AI Usage

I used AI tools (Claude, Codex) during this assignment:

- **Scaffold generation:** initial folder structure, metro.config.js, App.tsx boilerplate
- **Shared package:** API client skeleton, type definitions, test cases
- **Hand-edited by me:** mapper logic, OrderCard styling to match mockups, data shape analysis against openapi.yaml, metro monorepo path resolution
- **Discarded:** first attempt that simplified all three entities into one shared base type — violated the spec

## Time Spent

~4 hours across two sessions.
