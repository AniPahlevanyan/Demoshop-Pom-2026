import {expect, Page, Locator} from "@playwright/test";

const BASE_URL = "https://demowebshop.tricentis.com";
const LOGIN_URL = `${BASE_URL}/login`;







export class LoginPage {
    private page: Page;
    //private locator_header:Locator;
    private locator_logoutLink:Locator;
    private locator_validationError:Locator;
    private locator_emailValidationError:Locator;
    private locator_header:Locator;
    private locator_emailInput:Locator;
    private locator_passwordInput: Locator;
    private locator_loginButton: Locator

    constructor(page: Page  ) {
        this.page = page;
        this.locator_header = page.locator('.header');
        this.locator_logoutLink = page.locator('.ico-logout');
        this.locator_validationError = page.locator('.validation-summary-errors');
        this.locator_emailValidationError = page.locator('.field-validation-error');
        this.locator_emailInput = page.locator("#Email");
        this.locator_passwordInput = page.locator('#Password');
        this.locator_loginButton = page.locator('input.login-button');
    }


    async open(){
        await this.page.goto(LOGIN_URL);
    };

    async expectLoginIsSuccessful(){
         await expect(this.page).toHaveURL(BASE_URL);
         await expect(this.locator_header).toContainText("anitestingss@gmail.com");
         await expect(this.locator_header).toContainText("Log out");
         
    }
    async expectLogout(){
        await expect(this.page).toHaveURL(BASE_URL);
        await expect(this.locator_header).toContainText("Register");
        await expect(this.locator_header).toContainText("Log in");
        await expect(this.locator_logoutLink).toHaveCount(0);
    }
    async expectInvalidLogin(errorMessage:string){
         await expect(this.locator_validationError).toContainText(errorMessage);
         await expect(this.page).toHaveURL(LOGIN_URL);
    }

    async expectInvalidEmail(emailError:string){
        await expect(this.locator_emailValidationError).toContainText(emailError);
        await expect(this.page).toHaveURL(LOGIN_URL);
    }
    async expectRequiredFieldsVisibleAndEnable(){
        
        await expect(this.locator_emailInput, "email should be visible").toBeVisible();
        await expect(this.locator_passwordInput, 'password should be visible').toBeVisible();
        await expect(this.locator_loginButton, "login button should be visible").toBeVisible();
        

       
        await expect(this.locator_emailInput, "emailInput should be enabled").toBeEnabled();
        await expect(this.locator_passwordInput, "passwordInput should be enabled").toBeEnabled();
        await expect(this.locator_loginButton, "LoginButton should be enabled").toBeEnabled();
        
    }
}