import {Page, expect, Locator} from "@playwright/test";
// import {APP_ROUTES} from "../test-data/app-routes";
const Base_URL = "https://demowebshop.tricentis.com";

export class HomePage{
    private page:Page;
    private locator_topMenu:Locator;
    private locator_subMenu:Locator;
    private locator_menuLinks:Locator;

    constructor(page:Page,){
        this.page = page;
        this.locator_topMenu = page.locator('.header-menu > .top-menu');
        this.locator_subMenu = page.locator('.header-menu > .top-menu .sublist.firstLevel');
        this.locator_menuLinks = page.locator('.header-menu > .top-menu >li >a');
    }

   async open():Promise<void>{
        await this.page.goto(Base_URL);
    };
    async isMenuVisible(){
        await expect(  this.locator_topMenu).toBeVisible();
    };

    async clickOnTopMenuItem(topMenuItem:string){
        await this.locator_topMenu.getByRole('link', {name: topMenuItem}).click();
    };
   

    async hoverOnTopMenuItem(topMenuItem:string){
        await this.locator_topMenu.getByRole('link', {name: topMenuItem}).hover();
    };

    async clickOnSubMenuItem(subMenuIndex:number, submenuItem:string){
        const submenu = this.locator_subMenu.nth(subMenuIndex);
        await submenu.getByRole('link', {name: submenuItem}).click();
    };

    async clickAndExpectFakeCategory(fakeCategoryItem:string){
        const fakeItem = this.locator_topMenu.getByRole('link', {name:fakeCategoryItem});
        await expect(fakeItem,'Fake Categories should not exist').toHaveCount(0);
    };
    async expectMenuLinksCountLessOrEqual(menuItemCount:number){
        const menuLinks = this.locator_menuLinks;
        const actualCount = await menuLinks.count();
        expect(actualCount,'Menu items should be less or equal than 7').toBeLessThanOrEqual(menuItemCount);
    };
   

};