# Playwright Enterprise Testing Framework

An enterprise-grade, high-reliability automated testing framework built using Microsoft Playwright, TypeScript, and Node.js. This repository showcases state-of-the-art clean-code architectural patterns, CI/CD pipelines, containerization, and advanced reports integration suitable for massive, highly scaling corporate web and API portfolios.

---

## 🚀 Key Framework Dimensions

1. **Robust POM (Page Object Model)**: Strict isolation of DOM selector definitions and behavioral commands. No raw `.locator()` calls inside spec files.
2. **Modular Custom Fixture Extension**: Declares standard page abstractions in `fixtures/baseFixture.ts` to allow automatic inject of Login and Portal elements in test runs.
3. **Environment Segregation**: Standard configuration setup for `QA`, `STAGE`, and `PROD` using dotenv mapping.
4. **Data Driven Mock Injection**: Reads external `users.json` lists to loop login routines dynamically.
5. **Hyper-Parallel Webkit/Firefox/Chrome Engines**: Fully concurrent runner configuration to collapse cycle time.
6. **Trace and Artifact Collection on Flaky Retries**: Automatic trace recordings and system views captured upon localized failures.
7. **Full REST API Test Actions Helper**: Robust integration of Playwright `APIRequestContext` inside standard test directories to implement fast head-less test setup.
8. **GitHub Actions Integration Plan**: Workflow configurations targeting multi-environment tests and publishing artifact reports automatically.
9. **Docker Execution Wrapper**: Minimal base image configuration to assure hermetic alignment in any runner environment.
10. **Allure Custom Dashboard Results**: Beautiful step-by-step reporting containing status breakdowns, historical runs, and screenshot logs.

---

## 🛠️ Setting Up Local Run

### Prerequisites
- Node.js (v20+ recommended)
- NPM (v9+)

### Installation
```bash
npm install
```

### Running the Suites
```bash
# Run tests on QA environment
npm run test:qa

# Run tests on STAGE environment
npm run test:stage

# Run tests on PROD environment
npm run test:prod

# Target specific tags (e.g. Smoke Suite)
npx playwright test --grep @smoke
```

### Generating Reports
```bash
# Generate and open gorgeous reports
allure generate allure-results --clean -o allure-report
allure open allure-report
```
