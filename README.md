# 🚀 AI-Native Test Automation Framework (Claude + MCP Powered)

This project is an end-to-end test automation framework built with a **fully AI-assisted development workflow** using **Claude AI + MCP (Model Context Protocol)**.

The framework is designed with **TypeScript + Playwright Test** and follows **Page Object Model (POM)** architecture.

All test design, code generation, debugging support, and iterative improvements were produced through an AI-native workflow, then validated and structured into a production-ready automation framework.

---

## 📌 Project Overview

This project demonstrates a modern AI-driven QA engineering approach:

* UI test automation (Login, Products, Cart, Registration)
* API test automation
* Page Object Model (POM) architecture
* AI-generated test scenarios and locators
* MCP-assisted test execution workflow
* Dynamic test data generation
* Handling flaky UI behavior (ads/popups)
* Retry and stabilization strategies

---

## 🧠 AI Development Approach (Core Highlight)

This project was built using:

* 🤖 **Claude AI** for:

  * Test scenario generation
  * Page Object Model design
  * Locator strategy suggestions
  * Debugging and failure analysis

* 🔗 **MCP (Model Context Protocol)** for:

  * Structured context-aware automation flow
  * Iterative test refinement
  * Context-based test execution reasoning

### Result:

A fully working automation framework created through an **AI-first engineering workflow**, later refined into clean, maintainable TypeScript code.

---

## 🧱 Tech Stack

* **Language:** TypeScript
* **Automation Framework:** Playwright Test
* **Architecture:** Page Object Model (POM)
* **AI Stack:** Claude AI + MCP
* **Test Data:** Faker.js
* **IDE:** Visual Studio Code

---

## 📁 Project Structure

```text
automationexercise-playwright/
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   ├── products.spec.ts
│   │   ├── cart.spec.ts
│   │   └── register.spec.ts
│   └── api/
│       └── api.spec.ts
├── pages/
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── RegisterPage.ts
├── utils/
│   ├── testData.ts
│   └── helpers.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

---

## ⚙️ Installation

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
npm install
npx playwright install
```

---

## ▶️ Run Tests

```bash
npx playwright test
npx playwright test --headed
npx playwright test tests/ui/
npx playwright test tests/api/
npx playwright show-report
```

---

## 🧪 Test Coverage

### UI Tests

* Login validation flows
* Product search functionality
* Add to cart scenarios
* Multi-product cart validation
* User registration flow

### API Tests

* Products API validation
* Brands API validation

---

## 🧠 Key Engineering Concepts

### ✔ AI-Driven Test Design

Test cases were generated using Claude AI based on real-world QA scenarios.


### ✔ Page Object Model (POM)

Clear separation of:

* Page logic
* Test logic
* Utilities

### ✔ Flaky Test Handling

Custom strategies implemented for:

* Ads/popups
* Dynamic DOM elements
* Timing issues

---

## ⚠️ Challenges Solved

| Problem                    | Solution                    |
| -------------------------- | --------------------------- |
| Ads interfering with tests | Custom helper layer         |
| Dynamic UI elements        | Robust locator strategy     |
| Flaky tests                | Retry + stabilization logic |
| Test instability           | MCP-guided refinement       |

---

## 📊 Reporting

Playwright HTML reporting:

```bash
npx playwright show-report
```

Includes:

* Screenshots on failure
* Video recordings
* Trace debugging

---

## 🎯 Future Improvements

* GitHub Actions CI/CD pipeline
* Cross-browser expansion
* Visual regression testing
* AI-driven test generation pipeline automation

---

## 🤖 Final Note

This project represents a **next-generation QA automation approach**, where traditional manual test design is replaced by an **AI-assisted engineering workflow powered by Claude + MCP**.

---

## ⭐ Support

If you find this project useful, consider giving it a star on GitHub.
