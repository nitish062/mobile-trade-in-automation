# Mobile Trade-in Test Automation

A demo phone trade-in app (PhoneSwap) with UI, API, end-to-end and BDD tests.

**Stack:** JavaScript, Playwright, Cucumber, Node.js, GitHub Actions

## Run
    npm ci
    npx playwright install chromium
    npm test            # Playwright tests
    npm run demo        # watch the end-to-end test slowly
    npm run bdd         # Cucumber scenarios
    npm run report      # open HTML report
    npm start           # app on http://localhost:3000

Demo login: demo / demo123

## Structure
app/ (application), pages/ (Page Objects), fixtures/, test-data/, tests/ (ui, api, e2e), features/ (BDD)
