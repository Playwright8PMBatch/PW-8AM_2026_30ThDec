import {test as base} from '@playwright/test'
import {orangeLoginPage} from '../pages/orangeLoginPage'
import {configuration} from '../pages/Admin/configuration'
import {corporateBranding} from '../pages/Admin/corporateBranding'
import {jobManagement} from '../pages/Admin/jobManagement'
import {LoginPage} from '../pages/loginPage'
import {EmployeePage} from '../pages/PIM/EmployeePage'
import {LoginPagecsv} from '../pages/loginPagecsv'
import {LoginPageJson} from '../pages/loginPageJson'

type PageFixtures = {
    loginpage: orangeLoginPage,
    login: LoginPage,
    adminconfig: configuration,
    admincorporatebrand:corporateBranding,
    adminjobManage:jobManagement
    empPage:EmployeePage,
    Logincsv:LoginPagecsv,
    loginJson:LoginPageJson,
}

export const test = base.extend<PageFixtures>({
    loginpage: async ({page}, use)=>{
        await use(new orangeLoginPage(page))
    },

    loginJson: async ({page}, use)=>{
        await use(new LoginPageJson(page))
    },

    Logincsv: async ({page}, use)=>{
        await use(new LoginPagecsv(page))
    },

    login: async ({page}, use)=>{
        await use(new LoginPage(page))
    },
    
    empPage: async ({page}, use)=>{
        await use(new EmployeePage(page))
    },

    adminconfig: async ({page}, use)=>{
        await use(new configuration(page))
    },

    admincorporatebrand: async ({page}, use)=>{
        await use(new corporateBranding(page))
    },

    adminjobManage: async ({page}, use)=>{
        await use(new jobManagement(page))
    }
});

