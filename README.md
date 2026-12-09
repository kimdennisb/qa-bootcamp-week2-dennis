# QA Bootcamp Week 2

This repo has my Playwright tests for the Toolshop practice site (https://practicesoftwaretesting.com). There are UI tests for the homepage title, invalid login, search and sorting, plus API tests for products and carts.

## What you need

- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)

Clone the repo and open the folder in a terminal:

```bash
git clone https://github.com/kimdennisb/qa-bootcamp-week2-dennis.git
cd qa-bootcamp-week2-dennis
git checkout week2-day9
```

## Setup and run

1. Install the dependencies and the Chromium browser:

   ```bash
   npm install
   npx playwright install chromium
   ```

2. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   Use `copy .env.example .env`. You don't need to change anything in it. It already has the Toolshop site and API URLs.

3. Run the tests:

   ```bash
   npm test
   ```

   Each test prints a line with a pass or fail mark.

## Running one suite

```bash
npx playwright test
```

If a test fails, for example in the toolshop-ui.spec.ts, run it with a trace and open it in the trace viewer:

```bash
npx playwright test toolshop-ui --trace 
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## Day 6: profile validator

**File:** `src/ts-basics/profile-validator.ts`

A `Profile` type with optional settings, three example users, and a function `isNotified` that says whether a user has notifications turned on.

| User | Data | `isNotified` |
| --- | --- | --- |
| agent | `settings: { notifications: true }` | `true` |
| supervisor | no `settings` | `false` |
| admin | `settings: {}` | `false` |

**How it handles missing data**

- `settings?` and `notifications?` are both optional, so a user can have no settings, or settings with nothing in them.
- `user.settings?.notifications` uses optional chaining, so it doesn't crash when `settings` is missing.
- `?? false` falls back to `false` only when the value is `null` or `undefined`. A real `false` stays `false`.

**How to run**

```bash
npx tsx src/ts-basics/profile-validator.ts
```