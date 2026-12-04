# OrangeHRM Playwright & TypeScript Test Suite

![Playwright Tests](https://github.com/MarekWerno/orangehrm-playwright-ts/actions/workflows/playwright.yml/badge.svg)

A modular end-to-end UI, API, and hybrid test automation suite built with **Playwright** and **TypeScript**, targeting the [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com).

## Highlights
* **Page Object Model (POM):** Encapsulates UI locators and component interactions inside `pages/`.
* **Role-Based Session Caching:** Uses a `setup` project (`tests/auth.setup.ts`) to authenticate once and share browser state across feature suites.
* **UI + API Synchronization:** Pairs network response interception with dynamic table assertions.
* **Traceable Test Documentation:** Maps manual test scenarios directly to automated specs in [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md).

---

## Project Structure

```text
├── .github/workflows/playwright.yml   # GitHub Actions CI pipeline
├── docs/TEST_PLAN.md                  # Test strategy & manual-to-automated test matrix
├── pages/                             # Page Object Models
├── tests/
│   ├── auth.setup.ts                  # Authentication setup project
│   ├── admin/                         # Admin module & user table specs
│   ├── navigation/                    # General navigation tests
│   ├── pim/                           # PIM employee management specs
│   └── api/                           # Direct REST API specs
├── playwright.config.ts               # Global configuration & project dependencies
└── tsconfig.json                      # TypeScript compiler settings