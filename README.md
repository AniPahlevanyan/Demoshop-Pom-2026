
[![Playwright Tests](https://github.com/AniPahlevanyan/Demoshop-Pom-2026/actions/workflows/playwright.yml/badge.svg)](https://github.com/AniPahlevanyan/Demoshop-Pom-2026/actions/workflows/playwright.yml)

# Demoshop POM — UI Test Suite# Demoshop — Playwright POM Suite

UI test suite for demowebshop.tricentis.com, built with Playwright and
TypeScript using the Page Object Model.

Covers the authentication flow with 22 tests split into positive and
negative scenarios: form state and field validation, login and logout,
repeat login after logout, password masking, email format and case
handling, whitespace in credentials, and authorisation checks confirming
that protected pages redirect unauthenticated users — including after
logout.

Page objects hold locators and actions; tests are structured with
`test.step` so a failure reports which step broke.

The suite runs on every push via GitHub Actions, with credentials supplied through repository secrets.

Run with npx playwright test
