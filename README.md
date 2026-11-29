# pw-saucedemo-6304240028

![Playwright Tests](https://github.com/DESRANATANEILASIREGAR/pw-saucedemo-6304240028/actions/workflows/playwright.yml/badge.svg)

Test otomatis E2E untuk https://www.saucedemo.com memakai Playwright.

## Cara menjalankan di lokal
```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```

## Struktur folder
- `pages/` : Page Object (LoginPage, InventoryPage, CartPage, CheckoutPage)
- `tests/` : file test dan fixtures.js
- `.github/workflows/playwright.yml` : workflow GitHub Actions
- `playwright.config.js` : konfigurasi Playwright