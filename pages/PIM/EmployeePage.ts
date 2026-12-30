import { Locator, Page } from '@playwright/test';
import { LoginData } from '../../interfaces/empData';


export class EmployeePage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly createLoginDetailsToggle: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.middleNameInput = page.getByPlaceholder('Middle Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');

        const employeeIdGroup = page.locator('.oxd-input-group').filter({
            has: page.getByText('Employee Id', { exact: true })
        });

        this.employeeIdInput = employeeIdGroup.locator('input');
        this.createLoginDetailsToggle = page.getByText('Create Login Details', { exact: true });
        this.usernameInput = page.locator('.oxd-input-group').filter({
            has: page.getByText('Username', { exact: true })
        }).locator('input');
        this.passwordInput = page.locator('.oxd-input-group').filter({
            has: page.getByText('Password', { exact: true })
        }).locator('input');
        this.confirmPasswordInput = page.locator('.oxd-input-group').filter({
            has: page.getByText('Confirm Password', { exact: true })
        }).locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');
    }

    async clickPIM(){
        await this.page.getByRole('presentation',{name:'PIM'}).click();
    }
    async addEmployee(details: LoginData): Promise<void> {
        await this.firstNameInput.fill(details.Emp_First_Name);

        // if (details.middleName !== undefined) {
        //     await this.middleNameInput.fill(details.middleName);
        // }

        await this.lastNameInput.fill(details.Emp_last_Name);

        if (details.Employee_ID !== undefined) {
            await this.employeeIdInput.fill(details.Employee_ID);
        }

        if (details.Emp_User !== undefined || details.Emp_Pass !== undefined) {
            if (!details.Emp_User || !details.Emp_Pass) {
                throw new Error('Both username and password are required to create login details.');
            }

            await this.createLoginDetailsToggle.click();
            await this.usernameInput.fill(details.Emp_User);
            await this.passwordInput.fill(details.Emp_Pass);
            await this.confirmPasswordInput.fill(details.Emp_Pass);
        }

        await this.saveButton.click();
    }
}