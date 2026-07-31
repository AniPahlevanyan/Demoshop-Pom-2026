import {expect, Page} from "@playwright/test";

const SELECTORS = {

    emailInput : '#Email',
    passwordInput : '#Password',
    loginButton: 'input.login-button',
    heading : '.page-title h1',
    rememberMeCheck : '#RememberMe',
    registerButton: 'input.register-button',
    header : '.header',
    logoutLink : '.ico-logout',
    validationError: '.validation-summary-errors',
    emailValidationError: '.field-validation-error'
};




export async function loginAs (page: Page, email: string, password: string){
    await page.locator(SELECTORS.emailInput).fill(email);
    await page.locator(SELECTORS.passwordInput).fill(password)
    await page.locator(SELECTORS.loginButton).click();
};

export async function logout(page:Page){
    await page.locator(SELECTORS.logoutLink).click();
};