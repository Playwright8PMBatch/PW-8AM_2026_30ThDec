import {Page, Locator} from '@playwright/test'
import {LoginData} from '../interfaces/empData'

export class LoginPageJson{  
    // Access Modifiers (readonly, private, public, protected)
    public page:Page;           // access this property outside of the class
    readonly username:Locator;          //readonly assignment restricted
    private readonly password:Locator;  //Private access with in the class 
    protected loginbutton:Locator;      // use with in class and child class

    constructor(page:Page){
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginbutton = page.getByRole('button', {name:'Login'});
    }

    // actionable methods:
    async naviagte(){
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    async enterLoginDetails(data:LoginData){
        await this.username.fill(data.Username);
        await this.username.fill(data.Password);
        await this.loginbutton.click();
    }

    async getPageTitle(){
        return await this.page.title();
    }

    async getPageUrl(){
        return this.page.url();
    }
}