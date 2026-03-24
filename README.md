# ✈️ Airportr Automation — Playwright + TypeScript

> End-to-end test automation suite for [airportr.com](https://airportr.com/en/) built with **Playwright** and **TypeScript**.

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white)

---

## 📂 Project Structure

```
airportr-automation/
├── tests/
│   └── *.spec.ts          # Test files
├── pages/
│   └── *.ts               # Page Object Models (if used)
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies
└── README.md
```

---

## 🛠 Requirements

Make sure you have the following installed before setup:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ (LTS recommended) | [nodejs.org](https://nodejs.org/) |
| npm | v9+ *(comes with Node.js)* | — |
| VS Code | Latest | [code.visualstudio.com](https://code.visualstudio.com/) |
| Git | Latest | [git-scm.com](https://git-scm.com/) |

---

## 🔌 VS Code Extensions (Recommended)

Install these extensions for the best experience:

| Extension | ID |
|-----------|----|
| Playwright Test for VS Code | `ms-playwright.playwright` |
| ESLint | `dbaeumer.vscode-eslint` |
| Prettier | `esbenp.prettier-vscode` |
| TypeScript IntelliSense | *(built-in)* |
| Live  Server | *(for HTML Web view)* |

> **Quick install:** Open VS Code → `Ctrl+Shift+X` → Search and install each one.

---

## ⚙️ Setup Steps

### 1. Clone the Repository

```bash
git clone https://github.com/qasim0071/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install
```

> This downloads Chromium, Firefox, and WebKit browsers locally.

### 4. Install Playwright with TypeScript (Fresh Project Only)

> Skip this if you already cloned the repo — only needed when starting from scratch.

```bash
npm init playwright@latest
```

Select the following when prompted:

- Language → **TypeScript**
- Tests folder → `tests`
- GitHub Actions → your choice
- Install browsers → **Yes**

---

## ▶️ Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run a Specific Test File

```bash
npx playwright test tests/your-test-file.spec.ts
```

### Run in Headed Mode (See Browser)

```bash
npx playwright test --headed
```

### Run in a Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Tests with UI Mode (Visual Debugger)

```bash
npx playwright test --ui
```

---

## 📊 View Test Report

After test execution, open the HTML report:

```bash
npx playwright show-report
```

---

## 🐛 Debug Tests

### Debug a Specific Test

```bash
npx playwright test --debug tests/your-test-file.spec.ts
```

### Open Playwright Inspector

```bash
PWDEBUG=1 npx playwright test
```

---

## 🔧 Playwright Config Overview

`playwright.config.ts` is configured with:

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: 'https://airportr.com/en/',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox',  use: { browserName: 'firefox'  } },
    { name: 'webkit',   use: { browserName: 'webkit'   } },
  ],
});
```

---

## ⚡ Features

- ✅ Automated E2E tests for [airportr.com](https://airportr.com/en/)
- ✅ Written in **TypeScript** for type safety
- ✅ Cross-browser testing — Chromium, Firefox, WebKit
- ✅ Screenshots & videos on test failure
- ✅ HTML test report generation
- ✅ Playwright UI mode for visual debugging

---

## 📌 Important Notes

- Always run `npx playwright install` after cloning to get browser binaries
- Make sure you have a stable internet connection — tests run against live site
- Update `baseURL` in `playwright.config.ts` if the site URL changes

---

## 👨‍💻 Author

**Qasim Mahmood Khalid** — SQA Automation Engineer

[![GitHub](https://img.shields.io/badge/GitHub-qasim0071-181717?style=flat&logo=github)](https://github.com/qasim0071)

---
