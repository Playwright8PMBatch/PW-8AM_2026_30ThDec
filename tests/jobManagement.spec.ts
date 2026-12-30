import { expect, Page } from '@playwright/test';
import {test} from '../fixtures/customfixtures'

class JobManagementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username = 'Admin', password = 'admin123') {
    await this.page.goto('/web/index.php/auth/login');
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async openJobTitles() {
    await this.page.getByText('Admin', { exact: true }).click();
    await this.page.getByText('Job', { exact: true }).click();
    await this.page.getByRole('menuitem', { name: 'Job Titles' }).click();
  }

  async addJobTitle(title: string, description = 'Automated Playwright job title') {
    await this.page.getByRole('button', { name: 'Add' }).click();
    await this.page.getByPlaceholder('Job Title').fill(title);
    await this.page.locator('textarea').first().fill(description);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async editJobTitle(oldTitle: string, newTitle: string) {
    const row = this.page.getByRole('row').filter({ hasText: oldTitle });
    await row.locator('.oxd-table-row-cell-action-space button').first().click();
    await this.page.locator('.oxd-form input').first().fill(newTitle);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async deleteJobTitle(title: string) {
    const row = this.page.getByRole('row').filter({ hasText: title });
    await row.locator('.oxd-table-row-cell-action-space button').nth(1).click();
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
  }

  async expectJobTitle(title: string) {
    await expect(this.page.getByRole('row').filter({ hasText: title })).toBeVisible();
  }

  async expectJobTitleNotVisible(title: string) {
    await expect(this.page.getByText(title, { exact: true })).toHaveCount(0);
  }
}

test.describe('Job Management', () => {
  test('should add a job title', async ({ page }) => {
    const jobManagement = new JobManagementPage(page);
    const originalTitle = `QA Engineer ${Date.now()}`;
    const updatedTitle = `${originalTitle} - Updated`;

    await jobManagement.login();
    await jobManagement.openJobTitles();

    await jobManagement.addJobTitle(originalTitle);
    await jobManagement.expectJobTitle(originalTitle);

  });

    test('should edit a job title', async ({ page }) => {
    const jobManagement = new JobManagementPage(page);
    const originalTitle = `QA Engineer ${Date.now()}`;
    const updatedTitle = `${originalTitle} - Updated`;

    await jobManagement.login();
    await jobManagement.openJobTitles();

    await jobManagement.editJobTitle(originalTitle, updatedTitle);
    await jobManagement.expectJobTitle(updatedTitle);
  });

   test('should delete a job title', async ({ page }) => {
    const jobManagement = new JobManagementPage(page);
    const originalTitle = `QA Engineer ${Date.now()}`;
    const updatedTitle = `${originalTitle} - Updated`;

    await jobManagement.login();
    await jobManagement.openJobTitles();

    await jobManagement.deleteJobTitle(updatedTitle);
    await jobManagement.expectJobTitleNotVisible(updatedTitle);

  });
});

 test('Use Custom fixtures', async ({ page, loginpage }) => {
    
  })
