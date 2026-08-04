
import {test, expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BasePage } from '../pages/BasePage';

const Base_URL = "https://demowebshop.tricentis.com";
const SELECTORS = {
    topMenu: '.header-menu > .top-menu',
    subMenu:'.header-menu > .top-menu .sublist.firstLevel',
    menuLinks:'.header-menu > .top-menu >li >a'
};

test.describe('Menu Positive Scenarios', ()=>{
  let homePage:HomePage;
  let basePage:BasePage;

    test.beforeEach( async({page})=>{
      homePage = new HomePage(page);
      basePage = new BasePage(page);
        await homePage.open();
        });

    test('P-01 | Menu Visible', async({page})=>{
        await homePage.isMenuVisible();
        });


    test('P-02 | Check Books', async({page})=>{
        await test.step("Clicking on menu-books",async()=>{
            await homePage.clickOnTopMenuItem("Books");
        });
        await test.step("Expect Heading, Url, Title ", async()=>{
            await basePage.expectWeAreOnCorrectPage("Books","/books","Demo Web Shop. Books");
        });
 
    });


    test('P-03 | Check Computers', async({page}) => {

        await test.step("Clicking on menu-computers",async()=>{
            await homePage.clickOnTopMenuItem('Computers');
        });

        await test.step("Expect Heading, Url, Title",async()=>{
            await basePage.expectWeAreOnCorrectPage("Computers", "/computers", "Demo Web Shop. Computers")
        });   
    });


    test('P-04 | Check Electronics', async({page})=>{

       await test.step("Clicking on menu- Electronics", async()=>{   
            await homePage.clickOnTopMenuItem("Electronics");
        });

       await test.step("Expect Heading, Url, Title", async()=>{
            await basePage.expectWeAreOnCorrectPage("Electronics", "/electronics", "Demo Web Shop. Electronics");
        
        }); 
    });
    

    // test Check Apparel & Shoes
    test('P-05 | Check Apparel & Shoes', async({page})=>{

        await test.step("Clicking on menu- Apparel & Shoes", async()=>{
            await homePage.clickOnTopMenuItem("Apparel & Shoes");
        });

        await test.step("Expect Heading, Url, Title", async()=>{
            await basePage.expectWeAreOnCorrectPage("Apparel & Shoes", "/apparel-shoes", "Demo Web Shop. Apparel & Shoes");
        });
    });


    // test Check Digital downloads
    test('P-06 | Check Digital downloads', async({page})=>{

        await test.step("Clicking on menu- Digital downloads ", async()=>{
             await homePage.clickOnTopMenuItem("Digital downloads");
        });

        await test.step("Expect Heading, Url, Title", async()=>{
            await basePage.expectWeAreOnCorrectPage('Digital downloads','/digital-downloads', 'Demo Web Shop. Digital downloads' );
        });
    });


    // test Check Jewelry
    test('P-07 | Check Jewelry', async({page})=>{

        await test.step("Clicking on menu- Jewelry ", async()=>{
            await homePage.clickOnTopMenuItem("Jewelry");
        });

       await test.step("Expect Heading, Url, Title", async()=>{
            await basePage.expectWeAreOnCorrectPage("Jewelry", "/jewelry", "Demo Web Shop. Jewelry" );
        });
    });
    
    
    // test Check Gift Cards
    test("P-08 | Check Gift Cards", async({page})=>{

        await test.step("Clicking on menu- Gift Cards ", async()=>{
             await homePage.clickOnTopMenuItem("Gift Cards");
        });

        await  test.step("Expect Heading, Url, Title", async()=>{
            await basePage.expectWeAreOnCorrectPage("Gift Cards", "/gift-cards", "Demo Web Shop. Gift Cards");

        });
    });


    // ------ Testing Dropdown Menus ------
    test('P-09 | Check Computers -> Desktops', async({page})=>{

        await test.step("Hovering on menu-Computers", async()=>{
            await homePage.hoverOnTopMenuItem("Computers");
        });

        await test.step("Clicking on sublist - Desktop", async()=>{
            await homePage.clickOnSubMenuItem(0,'Desktop');
        });

        await test.step("Checking Desktops page", async()=>{
            await basePage.expectWeAreOnCorrectPage('Desktops', '/desktops', 'Demo Web Shop. Desktops' );
        });
    });


    test('P-10 | Check Computers - Notebooks', async({page})=>{

        await test.step("Hovering on menu- Computers", async()=>{
            await homePage.hoverOnTopMenuItem('Computers');
        });

        await test.step("Clicking on sublist- Notebooks ", async()=>{
            await homePage.clickOnSubMenuItem(0, 'Notebooks');
        });

        await test.step("Checking Notebooks page", async()=>{
            await basePage.expectWeAreOnCorrectPage('Notebooks', '/notebooks', 'Demo Web Shop. Notebooks');
        });     
    });


    // test Computers -> Accessories
    test("P-11 | Computers -> Accessories", async({page})=>{

        await test.step("Hovering on menu-Computers", async()=>{
            await homePage.hoverOnTopMenuItem("Computers");
        });

        await test.step("Clicking on sublist- Accessories", async()=>{
            await homePage.clickOnSubMenuItem(0, "Accessories");
        });

        await test.step("Checking Accessories page", async()=>{
            await basePage.expectWeAreOnCorrectPage('Accessories', '/accessories', 'Demo Web Shop. Accessories');
        }); 
    });


    test('P-12 | Check Electronics -> Camera, Photo', async({page})=>{

        await test.step("Hovering on menu- Electronics", async()=>{
           await homePage.hoverOnTopMenuItem('Electronics');
        });

        await test.step("Clicking on sublist- Camera, photo", async()=>{
            await homePage.clickOnSubMenuItem(1,'Camera, photo' );
        });

         await test.step("Checking Camera, photo page", async()=>{
            await basePage.expectWeAreOnCorrectPage('Camera, photo', '/camera-photo', 'Demo Web Shop. Camera, photo');
        });
    });


    // test Cell Electronics phones
    test("P-13 | Check Electronics-> Cell phones", async({page})=>{

        await test.step("Hovering on menu- Electronics", async()=>{
            await homePage.hoverOnTopMenuItem('Electronics');
        });

        await test.step("Clicking on sublist- Cell phones", async()=>{
            await homePage.clickOnSubMenuItem(1, 'Cell phones');
        });

        await test.step("Checking Cell phones page", async()=>{
            await basePage.expectWeAreOnCorrectPage('Cell phones', '/cell-phones', 'Demo Web Shop. Cell phones');
        });     
    });

});


test.describe("Menu Negative Scenarios", ()=>{
  let homePage:HomePage;
  let basePage:BasePage;

test.beforeEach(async({page})=>{
  homePage = new HomePage(page);
  basePage = new BasePage(page);
    await homePage.open();
    });

test("N-01 | 'Fake Categories' exist on menu", async({page})=>{
    await homePage.clickAndExpectFakeCategory('Fake Categories');
    });

test("N-02 | Menu items should not be more than 7 ", async({page})=>{
    await homePage.expectMenuLinksCountLessOrEqual(7);

    });
});



