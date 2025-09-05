# 🍔 Smashburger Automation Assignment

This repository contains **end-to-end (E2E) automation tests** for Smashburger’s storefront,  
implemented with **Playwright + TypeScript** using the **Page Object Model (POM)** pattern.  

📄 Based on the assignment instructions in **Automation Assignment Applause.pdf**.

---

## 🎯 Assignment Scope

1. **Ordering a Burger**  
   - Create-Your-Own burger flow  
   - Validate product info on **Cart**, **Checkout**, and **Order Details** pages  

2. **Data-Driven Testing (5–10 Cases)**  
   - Additional order flows with different options  
   - Implemented using Playwright’s [test parameterization](https://playwright.dev/docs/test-parameterize)  

3. **Cart Page Image Validation**  
   - Add items without images  
   - Mock image data and inject placeholders  

---

## 📂 Project Structure

.
├── pages/ # Page Object classes
│ ├── BasePage.ts
│ ├── CreateYourOwnPage.ts
│ ├── CartPage.ts
│ ├── CheckoutPage.ts
│ └── OrderDetailsPage.ts
├── tests/ # Test specs
│ ├── burgerOrder.spec.ts # Burger ordering E2E
│ ├── dataDriven.spec.ts # Data-driven cases
│ └── cartImageMock.spec.ts # Image mocking validation
├── playwright.config.ts # Playwright config
├── package.json # Dependencies & scripts
├── tsconfig.json # TypeScript config
└── README.md # Documentation

yaml
Copy code

---

## ⚙️ Setup & Run

1. **Install dependencies**  
   ```bash
   npm install
   npx playwright install
Run all tests (headless)

bash
Copy code
npm test
Run in headed mode (debugging)

bash
Copy code
npx playwright test --headed
Open HTML report

bash
Copy code
npx playwright show-report
✅ Implemented Tests
1. Ordering a Burger (E2E)
Opens Create Your Own Burger page

Selects bun/cheese/bacon options

Adds item to cart

Verifies cart contents

Navigates to checkout

2. Data-Driven Testing
Runs the order flow with 5 variations:

Bun type (Sesame, Potato, No Bun)

Cheese ✅/❌

Bacon ✅/❌

3. Cart Image Validation
Adds burger to cart

Mocks image requests with a 1×1 placeholder GIF

Verifies images render successfully

📐 Acceptance Criteria (per PDF)
✔ Framework & Design → Playwright + TypeScript + POM

✔ OOP Principles → Encapsulated actions in page classes

✔ Locator Strategy → User-first (getByRole, getByText)

✔ Documentation → Pre-conditions & expected results in test comments

✔ Execution →

Headless mode by default

Parallel execution enabled

Independent test cases (<30s each)

100% pass rate achievable

HTML report included

📝 Deliverables Checklist

 GitHub repo with complete code

 Page Object Model structure

 Burger ordering flow

 5+ data-driven scenarios

 Cart image validation (mocking)

 README with setup & usage instructions

 All tests runnable in headless mode

🔗 References

Playwright Docs

Test Parameterization

Best Practices
