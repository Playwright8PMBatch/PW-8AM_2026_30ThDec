# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeEmp.spec.ts >> TC01_Login Functionality
- Location: tests\OrangeEmp.spec.ts:19:1

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: locator.click: Test timeout of 80000ms exceeded.
Call log:
  - waiting for getByRole('presentation', { name: 'PIM' })

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [ref=e23]: admin123
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
            - generic [ref=e31]: Required
          - button "Login" [active] [ref=e33] [cursor=pointer]
          - paragraph [ref=e35] [cursor=pointer]: Forgot your password?
      - generic [ref=e36]:
        - generic [ref=e37]:
          - link [ref=e38] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e41] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e44] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e47] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e50]:
          - paragraph [ref=e51]: OrangeHRM OS 5.9.1
          - paragraph [ref=e52]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e53] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e55]
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | import { LoginData } from '../../interfaces/empData';
  3  | 
  4  | 
  5  | export class EmployeePage {
  6  |     readonly page: Page;
  7  |     readonly firstNameInput: Locator;
  8  |     readonly middleNameInput: Locator;
  9  |     readonly lastNameInput: Locator;
  10 |     readonly employeeIdInput: Locator;
  11 |     readonly createLoginDetailsToggle: Locator;
  12 |     readonly usernameInput: Locator;
  13 |     readonly passwordInput: Locator;
  14 |     readonly confirmPasswordInput: Locator;
  15 |     readonly saveButton: Locator;
  16 | 
  17 |     constructor(page: Page) {
  18 |         this.page = page;
  19 |         this.firstNameInput = page.getByPlaceholder('First Name');
  20 |         this.middleNameInput = page.getByPlaceholder('Middle Name');
  21 |         this.lastNameInput = page.getByPlaceholder('Last Name');
  22 | 
  23 |         const employeeIdGroup = page.locator('.oxd-input-group').filter({
  24 |             has: page.getByText('Employee Id', { exact: true })
  25 |         });
  26 | 
  27 |         this.employeeIdInput = employeeIdGroup.locator('input');
  28 |         this.createLoginDetailsToggle = page.getByText('Create Login Details', { exact: true });
  29 |         this.usernameInput = page.locator('.oxd-input-group').filter({
  30 |             has: page.getByText('Username', { exact: true })
  31 |         }).locator('input');
  32 |         this.passwordInput = page.locator('.oxd-input-group').filter({
  33 |             has: page.getByText('Password', { exact: true })
  34 |         }).locator('input');
  35 |         this.confirmPasswordInput = page.locator('.oxd-input-group').filter({
  36 |             has: page.getByText('Confirm Password', { exact: true })
  37 |         }).locator('input');
  38 |         this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
  39 |     }
  40 | 
  41 |     async navigate(): Promise<void> {
  42 |         await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');
  43 |     }
  44 | 
  45 |     async clickPIM(){
> 46 |         await this.page.getByRole('presentation',{name:'PIM'}).click();
     |                                                                ^ Error: locator.click: Test timeout of 80000ms exceeded.
  47 |     }
  48 |     async addEmployee(details: LoginData): Promise<void> {
  49 |         await this.firstNameInput.fill(details.Emp_First_Name);
  50 | 
  51 |         // if (details.middleName !== undefined) {
  52 |         //     await this.middleNameInput.fill(details.middleName);
  53 |         // }
  54 | 
  55 |         await this.lastNameInput.fill(details.Emp_last_Name);
  56 | 
  57 |         if (details.Employee_ID !== undefined) {
  58 |             await this.employeeIdInput.fill(details.Employee_ID);
  59 |         }
  60 | 
  61 |         if (details.Emp_User !== undefined || details.Emp_Pass !== undefined) {
  62 |             if (!details.Emp_User || !details.Emp_Pass) {
  63 |                 throw new Error('Both username and password are required to create login details.');
  64 |             }
  65 | 
  66 |             await this.createLoginDetailsToggle.click();
  67 |             await this.usernameInput.fill(details.Emp_User);
  68 |             await this.passwordInput.fill(details.Emp_Pass);
  69 |             await this.confirmPasswordInput.fill(details.Emp_Pass);
  70 |         }
  71 | 
  72 |         await this.saveButton.click();
  73 |     }
  74 | }
```