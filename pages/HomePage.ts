import {Page, expect} from "@playwright/test";
// import {APP_ROUTES} from "../test-data/app-routes";
const Base_URL = "https://demowebshop.tricentis.com";
const SELECTORS = {
    topMenu: '.header-menu > .top-menu',
    subMenu:'.header-menu > .top-menu .sublist.firstLevel',
    menuLinks:'.header-menu > .top-menu >li >a'
};

export class HomePage{
    private page:Page;
    private topMenu_selector:string;
    private subMenu_selector:string;
    private menuLinks_selector:string;

    constructor(page:Page,){
        this.page = page;
        this.topMenu_selector = '.header-menu > .top-menu';
        this.subMenu_selector = '.header-menu > .top-menu .sublist.firstLevel';
        this.menuLinks_selector = '.header-menu > .top-menu >li >a';
    }

   async open():Promise<void>{
        await this.page.goto(Base_URL);
    };
    async isMenuVisible(){
        await expect(  this.page.locator(this.topMenu_selector)).toBeVisible();
    };

    async clickOnTopMenuItem(topMenuItem:string){
        await this.page.locator(SELECTORS.topMenu).getByRole('link', {name: topMenuItem}).click();
    };
    async expectWeAreOnCorrectPage(heading:string, url:string, title:string){
        await expect( this.page.getByRole('heading', {name: heading, exact:true}) ).toBeVisible();
        await expect( this.page ).toHaveURL(`${Base_URL}${url}`);
        await expect( this.page ).toHaveTitle(title);
    };

    async hoverOnTopMenuItem(topMenuItem:string){
        await this.page.locator(SELECTORS.topMenu).getByRole('link', {name: topMenuItem}).hover();
    };

    async clickOnSubMenuItem(subMenuIndex:number, submenuItem:string){
        const submenu = this.page.locator(SELECTORS.subMenu).nth(subMenuIndex);
        await submenu.getByRole('link', {name: submenuItem}).click();
    };

    async clickAndExpectFakeCategory(fakeCategoryItem:string){
        const fakeItem = this.page.locator(SELECTORS.topMenu).getByRole('link', {name:fakeCategoryItem});
        await expect(fakeItem,'Fake Categories should not exist').toHaveCount(0);
    };
    async expectMenuLinksCountLessOrEqual(menuItemCount:number){
        const menuLinks = this.page.locator(SELECTORS.menuLinks);
        const actualCount = await menuLinks.count();
        expect(actualCount,'Menu items should be less or equal than 7').toBeLessThanOrEqual(menuItemCount);
    };
   

};