# Gold Ornament Calculator PWA

A lightweight, offline-capable Progressive Web App (PWA) designed for calculating gold ornament prices, rates, and making charges tailored for the Indian market.

---

## 🤖 AI Assistant Context (READ FIRST)

If you are an AI assistant picking up this project to add features, debug, or modify code, you **must** adhere strictly to the following architectural constraints and guidelines:

### 1. Architectural Constraints
* **Tech Stack:** Vanilla JavaScript, HTML5, and Tailwind CSS (via CDN).
* **Zero Heavy Frameworks:** DO NOT introduce React, Vue, Angular, or heavy libraries. The app must remain under 1MB and load instantly.
* **Offline-First (PWA):** The app works 100% offline. If you add new static assets (images, fonts, scripts), you must ensure they are handled gracefully by the PWA environment (though `service-worker.js` is currently caching dynamically).
* **Separation of Concerns:** 
  * `js/calculator.js` MUST contain ONLY pure functions for mathematical logic. No DOM manipulation.
  * `js/ui.js` handles ALL DOM manipulation and event listeners.
* **Multi-language Support:** The app supports English, Hindi, and Gujarati. Do not hardcode user-facing strings in HTML or UI logic. Use the dictionary in `js/i18n.js`.

### 2. Testing Requirements
* **Unit Tests:** The math engine (`js/calculator.js`) maintains **100% unit test coverage** using Jest. Modify `tests/calculator.test.js` if logic changes.
* **E2E Tests:** UI flows and interactions are covered using **Playwright**. Modify `e2e/*.spec.js` if DOM structure or critical flows change.
* Never suggest code changes without also ensuring the relevant Jest/Playwright tests are updated or added.

### 3. Agent Execution Limits (Security)
* **DO NOT attempt to execute `git commit`, `git push`, or `git reset`.** The user's execution environment explicitly denies these commands to AI agents.
* Propose code modifications using standard file edit tools, then instruct the user to test and commit the changes manually.

### 4. CI/CD & Deployment Pipeline
* The project is continuously deployed to Firebase Hosting via GitHub Actions.
* **DO NOT interact with Firebase CLI.**
* **Deployment Workflow:** 
  1. Create a non-main branch.
  2. Implement features and ensure `npm test` passes.
  3. The user manually pushes the branch to GitHub and opens a Pull Request to `main`.
  4. Merging the PR triggers the `.github/workflows/deploy.yml` pipeline, which runs tests and automatically deploys to Firebase.

---

## 📁 Project Structure

```text
.
├── index.html                   # Main UI entry point (Tailwind CSS applied here)
├── manifest.json                # PWA manifest
├── service-worker.js            # PWA offline cache handler
├── firebase.json                # Firebase Hosting configuration
├── js/
│   ├── calculator.js            # Pure math logic (Test-driven)
│   ├── ui.js                    # DOM manipulation & event binding
│   └── i18n.js                  # Localization dictionary
├── tests/
│   └── calculator.test.js       # Jest unit tests for the math engine
├── package.json                 # Node dependencies (Jest, Playwright)
├── playwright.config.js         # Playwright configuration
├── e2e/                         # Playwright end-to-end tests
│   ├── calculator-flow.spec.js  
│   ├── localization.spec.js     
│   ├── mode2-find-rate.spec.js  
│   └── mode3-find-charges.spec.js
└── .github/workflows/           
    └── deploy.yml               # GitHub Actions CI/CD pipeline (Runs on PRs and merges)
```

## ✨ Features

- **Three Calculation Modes:**
  - Calculate Total: Standard billing calculation including Weight, Rate, Making Charges, and GST.
  - Find Rate: Reverse-calculate the implied Gold Rate from a final bill amount.
  - Find Charges: Reverse-calculate implied Making Charges from a final bill amount.
- **Print Estimates:** Generate clean, space-optimized 1/16th A4 physical receipts directly from the app. Includes an interactive slot-selector grid to save paper by reusing the same A4 sheet.
- **Offline-First PWA:** Installs directly to mobile home screens and works seamlessly without an internet connection via Service Workers.
- **Multilingual Support:** English, Hindi (हिंदी), and Gujarati (ગુજરાતી) supported out of the box.
- **Dark Mode:** Automatically adapts to device system themes.

## 🚀 Local Development Workflow

### 1. Run the App Locally
Because this app uses ES6 Modules (if applicable) and Service Workers, it must be served over HTTP, not `file://`.
Run any simple local server:
```bash
npx serve .
# or
python3 -m http.server 8000
```

### 2. Run the Test Suites
Ensure dependencies are installed:
```bash
npm install
```

Run unit tests (Math logic):
```bash
npm run test
```

Run End-to-End UI tests (Playwright):
```bash
npm run test:e2e
```

Alternatively, run all tests at once:
```bash
npm run test:all
```

### 3. Deployment
Handled entirely by GitHub. Do not attempt manual Firebase deployments.
```bash
git checkout -b feature/your-new-feature
# ... make changes ...
git add .
git commit -m "feat: your new feature description"
git push -u origin feature/your-new-feature
```
Then, create a Pull Request on GitHub. Once merged to `main`, GitHub Actions will deploy it live.