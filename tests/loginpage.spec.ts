import {test,expect} from '@playwright/test'
import {orangeLoginPage} from '../pages/orangeLoginPage'

test("OrangeHrm Login Process", async({page})=>{

    const loginpage = new orangeLoginPage(page); // orangeLoginPage class name (object creationa0)

    // call class methods:
    await loginpage.naviagte();
    await loginpage.enterLoginDetails();
    await loginpage.getPageTitle();
    
});
