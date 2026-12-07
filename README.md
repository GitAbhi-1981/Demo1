# Gmail browser test

This project uses one Gherkin feature with a Node.js implementation:

- Node.js: Cucumber.js + Playwright + TypeScript

The default scenario opens Gmail and checks that the page title contains `Gmail`. A separate, opt-in scenario can submit credentials from `.env` and check for the inbox.

## Node.js

Requires Node.js 18 or newer.

```powershell
npm install
npx playwright install chromium
npm run typecheck
npm test
```

To run the login scenario, use a test account and set `GMAIL_USER` and `GMAIL_PASSWORD` in `.env`, then run:

```powershell
$env:HEADED = "1"
npm run test:login
Remove-Item Env:HEADED
```

Google may require additional verification or block automated sign-in. The test does not attempt to bypass those checks; complete any challenge manually in the headed browser.

To show the browser in headed mode:

```powershell
$env:HEADED = "1"
npm test
Remove-Item Env:HEADED
```

## Credentials

Create `.env` from the example if it does not already exist, then enter local values for `GMAIL_USER` and `GMAIL_PASSWORD`:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

The `.env` file is ignored by Git. The default homepage test does not load these values or sign in; only `npm run test:login` uses them.

Google may redirect or show region-specific consent content. This test only checks the page title and does not require Gmail credentials.

## Demo1 notes

This is for learning purpose
I like to move it move it
