# SauceDemo Playwright Automation Framework

[![Playwright Tests](https://github.com/sahardwaikat-sa/SauceDemo-Playwright-automation-project/actions/workflows/playwright.yml/badge.svg)](https://github.com/sahardwaikat-sa/SauceDemo-Playwright-automation-project/actions/workflows/playwright.yml)

End-to-end test automation for [SauceDemo](https://www.saucedemo.com) built with **Playwright Test** and **JavaScript**. The framework uses the Page Object Model, custom fixtures, reusable test data, authenticated browser state, rich reporting, failure artifacts, and a GitHub Actions CI pipeline.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Test Coverage](#test-coverage)
- [Architecture](#architecture)
- [Reporting and Artifacts](#reporting-and-artifacts)
- [Continuous Integration](#continuous-integration)
- [Writing New Tests](#writing-new-tests)
- [Known Issues](#known-issues)
- [Troubleshooting](#troubleshooting)
- [Tooling for AI-Assisted Test Development](#tooling-for-ai-assisted-test-development)
- [License](#license)
-  [Agentic Testing (Playwright Agents)](#agentic-testing-playwright-agents)
- [CI/CD Integration (GitHub Actions)](#cicd-integration-github-actions)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright Test](https://playwright.dev/) `^1.65` | Browser automation and test runner |
| JavaScript (ES modules) | Test and framework code |
| Node.js 22 (CI) | Runtime |
| GitHub Actions | Continuous integration |
| npm | Dependency management |

---

## Features

- **Page Object Model** with a shared `BasePage` and a reusable `Header` component.
- **Custom fixtures** that inject page objects directly into tests.
- **Authentication setup project** that logs in once and reuses `storageState`.
- **Data-driven test data** for users, products, checkout information, and sort options.
- **Tags** (`@smoke`, `@e2e`) for targeted test runs.
- **HTML, JUnit, list, and GitHub reporters**.
- **Screenshots, videos, and traces** captured on failure.
- **GitHub Actions CI** on push, pull request, schedule, and manual dispatch.
- **Expected-failure tracking** for a known SauceDemo defect.

---

## Project Structure

```text
saucedemo-playwright-framework/
├── .github/
│   ├── agents/                     # Playwright planner/generator/healer agent definitions
│   └── workflows/
│       ├── copilot-setup-steps.yml # Environment setup for Copilot agents
│       └── playwright.yml          # CI pipeline
├── .vscode/
│   └── mcp.json                    # Playwright MCP server configuration
├── specs/                          # Test plans and scenario documentation
├── src/
│   ├── components/
│   │   └── Header.js               # Shared header/cart/logout component
│   ├── data/
│   │   ├── checkout.js             # Valid checkout information
│   │   ├── products.js             # Product catalogue and sort options
│   │   └── users.js                # Test credentials
│   ├── fixtures/
│   │   └── index.js                # Extended test fixture with page objects
│   ├── pages/
│   │   ├── BasePage.js             # Shared navigation and locator helpers
│   │   ├── CartPage.js
│   │   ├── CheckoutPage.js
│   │   ├── InventoryPage.js
│   │   └── LoginPage.js
│   └── utils/
│       └── money.js                # Price parsing and money-safe calculations
├── tests/
│   ├── auth.setup.js               # Saves authenticated storage state
│   ├── auth/                       # Login and logout scenarios
│   ├── cart/                       # Cart and cart-page scenarios
│   ├── checkout/                   # Checkout validation and totals
│   ├── e2e/                        # End-to-end purchase journeys
│   ├── inventory/                  # Product listing and sorting
│   └── seed.spec.js                # Seed scenario for generated tests
├── playwright.config.js
├── package.json
└── README.md
```

Generated folders such as `test-results/`, `playwright-report/`, `blob-report/`, and `playwright/.auth/` are excluded by `.gitignore`.

---

## Prerequisites

- **Node.js 18+** (Node 22 is used in CI)
- **npm**
- Internet access to `https://www.saucedemo.com`

---

## Getting Started

```bash
git clone https://github.com/sahardwaikat-sa/SauceDemo-Playwright-automation-project.git
cd SauceDemo-Playwright-automation-project
npm install
npx playwright install --with-deps chromium
```

The first test run creates `playwright/.auth/standard.json` through the `setup` project. This file is generated locally and is never committed.

---

## Running Tests

```bash
# Run the full suite (setup + chromium)
npm test

# Run with a visible browser
npm run test:headed

# Open Playwright UI mode
npm run test:ui

# Step through tests with the Playwright Inspector
npm run test:debug
```

### Useful Playwright commands

```bash
# Run only the Chromium project
npx playwright test --project=chromium

# Run only the authentication setup
npx playwright test --project=setup

# Run a single file
npx playwright test tests/cart/cart.spec.js

# Run tests by tag
npx playwright test --grep "@smoke"
npx playwright test --grep "@e2e"

# Run tests whose title matches a scenario ID
npx playwright test --grep "TC-CART"
```

---

## Test Coverage

The suite currently contains **43 tests across 22 files**, including the authentication setup.

| Area | Location | What is covered |
|---|---|---|
| Authentication | `tests/auth/` | Standard login, locked-out user, invalid password, required username, logout |
| Inventory | `tests/inventory/` | Product listing, name/price sorting in both directions, sorting persistence with cart actions |
| Cart | `tests/cart/` | Add/remove products, badge state, cart persistence, cart page content, continue shopping, product details, empty-cart checkout |
| Checkout | `tests/checkout/` | Required-field validation, overview totals, cancel from customer information |
| End-to-end | `tests/e2e/` | Full purchase, successful purchase with totals, cancel from overview, reload during checkout |
| Seed | `tests/seed.spec.js` | Baseline authenticated inventory page used by generated tests |

---

## Architecture

### Page objects

Each page extends `BasePage`, which provides shared navigation and locator helpers:

```js
await page.goto(this.path);
await page.reload();
this.page.url();
this.page.title();
this.byTestId('username');
```

Page objects contain locators and actions only. Assertions live in the test files.

### Components

`src/components/Header.js` models UI shared across pages: the shopping cart link, cart badge, menu button, logout link, open-cart action, and logout action.

### Fixtures

`src/fixtures/index.js` extends Playwright's base test and injects page objects:

```js
test('example', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  // page objects are ready to use
});
```

Import `test` and `expect` from `../../src/fixtures/index.js`, not directly from `@playwright/test`, to get these fixtures.

### Test data

Reusable data lives in `src/data/`:

- `users.js` — standard and locked-out credentials
- `products.js` — product names, prices, catalogue list, and sort option values
- `checkout.js` — valid checkout information

### Money handling

`src/utils/money.js` parses currency strings, formats prices, and sums in cents to avoid floating-point errors.

---

## Reporting and Artifacts

Configuration lives in `playwright.config.js`.

### Reporters

| Reporter | Output |
|---|---|
| `list` | Console output |
| `html` | `playwright-report/index.html` |
| `junit` | `test-results/junit.xml` |
| `github` | Inline annotations when running in GitHub Actions |

Open the HTML report:

```bash
npm run report
```

### Failure artifacts

Locally, failed tests retain:

- Full-page screenshot — `test-results/<test-name>/test-failed-1.png`
- Video — `test-results/<test-name>/video.webm`
- Trace — `test-results/<test-name>/trace.zip`
- Error context — `test-results/<test-name>/error-context.md`

In CI, traces are captured on the first retry to reduce storage usage. Screenshots and videos are retained only on failure in both environments.

Open a trace:

```bash
npm run trace -- "test-results/<test-name>/trace.zip"
```

Or with Playwright directly:

```bash
npx playwright show-trace "test-results/<test-name>/trace.zip"
```

---

## Continuous Integration

The workflow is defined in `.github/workflows/playwright.yml`.

### Triggers

- Push to `main`
- Pull request targeting `main`
- Daily scheduled run at `05:00 UTC`
- Manual `workflow_dispatch`

### Pipeline steps

1. Checkout the repository.
2. Set up Node 22 with npm caching.
3. Install dependencies with `npm ci`.
4. Cache Playwright browser binaries.
5. Install Chromium with OS dependencies.
6. Run `npx playwright test --project=chromium`.
7. Upload artifacts.

### Artifacts

| Artifact | Contents | Retention |
|---|---|---|
| `playwright-report` | HTML report | 14 days |
| `junit-results` | JUnit XML | 14 days |
| `test-results` | Traces, screenshots, videos, error context (on failure) | 7 days |

View runs in the [Actions tab](https://github.com/sahardwaikat-sa/SauceDemo-Playwright-automation-project/actions).

The current pipeline is **CI with artifact publishing**. It does not deploy the report to an external site.

---

## Writing New Tests

```js
import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test('adds a product and updates the badge', { tag: '@smoke' }, async ({
  inventoryPage,
}) => {
  await test.step('Add a product', async () => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
  });

  await test.step('Verify the cart badge', async () => {
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
```

### Conventions

- Put locators and actions in page objects; keep assertions in tests.
- Use `data-test` attributes through `getByTestId` or `BasePage.byTestId`.
- Reuse data from `src/data/` instead of hardcoding values.
- Add `@smoke` to critical-path tests and `@e2e` to full journeys.
- Use `test.step()` to make reports readable.
- Import the custom `test`/`expect` from `src/fixtures/index.js`.

---

## Known Issues

SauceDemo currently allows checkout with an empty cart. This is tracked as an expected failure using `test.fail()` in:

- `tests/cart/cart.spec.js` — `TC-CART-14`
- `tests/cart/cart.spec.js` — `TC-CART-15`
- `tests/cart/empty-cart-checkout.spec.js` — `Empty cart checkout behavior`

These tests pass while the defect is present. Remove `test.fail()` once SauceDemo fixes the behaviour.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `Executable doesn't exist` | Run `npx playwright install --with-deps chromium` |
| `storageState` file missing | Run `npx playwright test --project=setup` |
| Tests fail because SauceDemo is slow/unreachable | Check network access and retry; CI retries failures twice |
| HTML report is empty or missing | Run tests first, then `npm run report` |
| Trace file will not open | Use `npx playwright show-trace "<path-to-trace.zip>"` |
| `gh` command not found | Install GitHub CLI or use the Actions tab in the browser |

---

## Tooling for AI-Assisted Test Development

The repository includes tooling for generating and maintaining tests with Playwright agents:

- `.github/agents/playwright-test-planner.agent.md` — creates test plans
- `.github/agents/playwright-test-generator.agent.md` — generates Playwright tests
- `.github/agents/playwright-test-healer.agent.md` — debugs and fixes failing tests
- `.vscode/mcp.json` — starts the Playwright MCP test server
- `specs/` — test plans, including `saucedemo-e2e.plan.md`
- `tests/seed.spec.js` — baseline scenario used by generated tests

---
## Agentic Testing (Playwright Agents)

This framework integrates **Playwright AI Test Agents** (`Planner`, `Generator`, and `Healer`) via MCP to accelerate test authoring and self-healing maintenance:

- **Planner (`playwright-test-planner`):** Explores live application flows using the authenticated seed test (`tests/seed.spec.js`) and generates structured Markdown test plans under `specs/`.
- **Generator (`playwright-test-generator`):** Converts approved Markdown test plans into executable Playwright specs using `data-test` locators and framework conventions.
- **Healer (`playwright-test-healer`):** Diagnoses test failures, repairs broken selectors or timing issues automatically, and preserves intentional known-bug markers (`test.fail()`).

### Quick Start with Agents

```bash
# Initialize Playwright agents for VS Code
npx playwright init-agents --loop=vscode
---
## License

ISC
