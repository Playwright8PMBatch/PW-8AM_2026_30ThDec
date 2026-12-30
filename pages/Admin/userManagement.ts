import { Locator, Page } from '@playwright/test';

export interface UserSearchFilters {
    username?: string;
    userRole?: string;
    employeeName?: string;
    status?: string;
}

export class userManagement {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly userRoleDropdown: Locator;
    readonly employeeNameInput: Locator;
    readonly statusDropdown: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly addButton: Locator;
    readonly userRows: Locator;

    constructor(page: Page) {
        this.page = page;

        const searchForm = page.locator('.oxd-form');
        const textboxes = searchForm.getByRole('textbox');
        const dropdowns = searchForm.locator('.oxd-select-text');

        this.usernameInput = textboxes.nth(0);
        this.userRoleDropdown = dropdowns.nth(0);
        this.employeeNameInput = textboxes.nth(1);
        this.statusDropdown = dropdowns.nth(1);
        this.searchButton = searchForm.getByRole('button', { name: 'Search' });
        this.resetButton = searchForm.getByRole('button', { name: 'Reset' });
        this.addButton = page.getByRole('button', { name: 'Add', exact: true });
        this.userRows = page.locator('.oxd-table-body .oxd-table-card');
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    }

    async searchUsers(filters: UserSearchFilters): Promise<void> {
        if (filters.username !== undefined) {
            await this.usernameInput.fill(filters.username);
        }

        if (filters.userRole !== undefined) {
            await this.selectFilterOption(this.userRoleDropdown, filters.userRole);
        }

        if (filters.employeeName !== undefined) {
            await this.employeeNameInput.fill(filters.employeeName);
        }

        if (filters.status !== undefined) {
            await this.selectFilterOption(this.statusDropdown, filters.status);
        }

        await this.searchButton.click();
    }

    async resetSearch(): Promise<void> {
        await this.resetButton.click();
    }

    async openAddUser(): Promise<void> {
        await this.addButton.click();
    }

    getUserRow(username: string): Locator {
        return this.userRows.filter({ hasText: username });
    }

    async getPageTitle(): Promise<string> {
        return this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }

    private async selectFilterOption(dropdown: Locator, value: string): Promise<void> {
        await dropdown.click();
        await this.page.locator('.oxd-select-option').filter({ hasText: value }).click();
    }
}