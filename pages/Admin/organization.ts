import { Page } from '@playwright/test';

export class organization {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewOrganizationGeneralInformation');
    }

    async getPageTitle(): Promise<string> {
        return this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }
}
