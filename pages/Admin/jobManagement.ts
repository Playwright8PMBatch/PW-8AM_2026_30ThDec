import { Locator, Page } from '@playwright/test';

export interface JobSearchFilters {
    jobTitle?: string;
    jobDescription?: string;
}

export class jobManagement {
    readonly page: Page;
    readonly jobTitleInput: Locator;
    readonly jobDescriptionInput: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly addButton: Locator;
    readonly jobRows: Locator;

    constructor(page: Page) {
        this.page = page;

        const searchForm = page.locator('.oxd-form');
        const textboxes = searchForm.getByRole('textbox');

        this.jobTitleInput = textboxes.nth(0);
        this.jobDescriptionInput = textboxes.nth(1);
        this.searchButton = searchForm.getByRole('button', { name: 'Search' });
        this.resetButton = searchForm.getByRole('button', { name: 'Reset' });
        this.addButton = page.getByRole('button', { name: 'Add', exact: true });
        this.jobRows = page.locator('.oxd-table-body .oxd-table-card');
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList');
    }

    async searchJobs(filters: JobSearchFilters): Promise<void> {
        if (filters.jobTitle !== undefined) {
            await this.jobTitleInput.fill(filters.jobTitle);
        }

        if (filters.jobDescription !== undefined) {
            await this.jobDescriptionInput.fill(filters.jobDescription);
        }

        await this.searchButton.click();
    }

    async resetSearch(): Promise<void> {
        await this.resetButton.click();
    }

    async openAddJob(): Promise<void> {
        await this.addButton.click();
    }

    getJobRow(jobTitle: string): Locator {
        return this.jobRows.filter({ hasText: jobTitle });
    }

    async getPageTitle(): Promise<string> {
        return this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }
}
