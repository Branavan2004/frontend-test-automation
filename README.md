# Frontend Test Automation

A frontend E2E test automation suite built with Playwright and TypeScript, demonstrating UI automation patterns against [Books to Scrape](https://books.toscrape.com) — a public demo site with realistic e-commerce user journeys.

## What's tested

| File | Tests | What it covers |
|---|---|---|
| `homepage.spec.ts` | 5 | Page load, 20-book listing, price format validation, pagination, category filtering |
| `book-detail.spec.ts` | 5 | Title display, price validation, availability status, breadcrumb navigation, product description |
| `navigation.spec.ts` | 4 | Category sidebar count, filtered results, breadcrumb navigation, mobile responsive layout |

14 test cases across 3 spec files, running on Chromium and Firefox.

## Architecture

### Page Object Model
Selectors and actions live in `pages/` rather than scattered across test files. If the UI changes, one file gets updated — not every test.

```
pages/
├── HomePage.ts        # Catalogue listing — book cards, categories, pagination
└── BookDetailPage.ts  # Book detail page — title, price, availability

tests/
├── homepage.spec.ts
├── book-detail.spec.ts
└── navigation.spec.ts
```

## Getting started

```bash
npm install
npx playwright install chromium firefox
npm test
npm run test:headed   # with browser visible
npm run test:report   # open HTML report
```

## Run specific tests

```bash
npx playwright test tests/homepage.spec.ts
npx playwright test --project=chromium
npx playwright test -g "should display 20 books by default"
```

## Config highlights

- Base URL — `https://books.toscrape.com`
- Browsers — Chromium and Firefox in parallel
- Retries — 1 on failure
- Timeout — 60 seconds per test
- Screenshots captured automatically on failure

## Notes from development

- Add to Basket button uses `button[type="submit"]` — confirmed by DOM inspection, no named class present
- Homepage URL resolves to `/index.html` not `/` — URL assertions use regex to handle both
- WebKit excluded due to local disk space constraint — Chromium and Firefox provide sufficient cross-browser coverage

## Tech stack

- Playwright Test v1.43
- TypeScript
- Page Object Model
- Chromium + Firefox
