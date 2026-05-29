# Clear Energy — 3-App Take-Home

## Setup
1. `npm install` (from repo root)
2. `npx json-server mock-api.json --port 4000`
3. Start each app:
   ```
   cd apps/customer && npx expo start
   cd apps/driver && npx expo start
   cd apps/admin-mobile && npx expo start
   ```

## Tech choices
- **npm workspaces**: sufficient for 3 apps, no Turborepo overhead needed at this scale
- **Expo managed workflow**: fastest path to running on Android emulator
- **TanStack Query v5**: handles loading/error/empty states, abort signal, caching out of the box
- **Vitest**: faster than Jest for the shared package unit test, no React Native config needed

## What was cut
- Auth (hardcoded userId as per brief)
- Real backend (json-server only)
- Pixel-perfect mockup matching (structure over style in the time budget)

## What I would add with more time
- OpenAPI type generation with orval (types derived from openapi.yaml automatically)
- Storybook for OrderCard visual testing across all three modes
- Maestro E2E tests for each happy path

## AI usage
- Used Claude to generate initial scaffold prompts and folder structure plan
- Used Codex (OpenAI) to generate: packages/shared/* files, screen components, App.tsx files
- Hand-edited: OrderCard styling, metro.config.js paths, mock-api.json data
- Discarded: initial App.tsx from Codex that used class components

## Hours spent
[fill in your actual time honestly]
