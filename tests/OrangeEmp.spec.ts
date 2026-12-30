import {expect} from '@playwright/test'
import {ExcelReader} from '../Utility/ExcelReader'
import {LoginData} from '../interfaces/empData'
import {LoginPage} from '../pages/loginPage'
import {test} from '../fixtures/customfixtures'
import * as path from 'path'
import {EmployeePage} from '../pages/PIM/EmployeePage'
import {LoginPagecsv} from '../pages/loginPagecsv'
import {CSVReader} from '../Utility/csvReader'
import {readJson} from '../Utility/jsonReader'

// excel path and sheet name
const filepath = path.resolve('files','XL_Data.xlsx');
// console.log(filepath);

const logindata = ExcelReader.readExcel<LoginData>(filepath, 'EmpData');
// console.log(logindata);

test(`${logindata[0].Testcase_ID}`, async({page,login,empPage})=>{
    await login.naviagte();
    await login.enterLoginDetails(logindata[0]);
    
    // PIM
    await empPage.clickPIM();
    await empPage.addEmployee(logindata[0]);

});

// read CSV data:
const testdata = CSVReader.readCSV('./files/CSV_login.csv');

test(`${testdata[1].Testcase_ID}`, async({Logincsv})=>{
    await Logincsv.naviagte();
    await Logincsv.enterLoginDetails(testdata[1]);
})

// Read JSON Data:
test("Read Json Data for login Page", async ({page, loginJson}) => {
    const jsonData = readJson('./files/JSON_login.json') as LoginData[];
    // console.log(jsonData);

    await loginJson.naviagte();
    await loginJson.enterLoginDetails(jsonData[0])
})

