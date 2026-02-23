import { test, expect } from '@playwright/test';

// Test suite for Projects Page

test.describe('Projects Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the Projects Page
    await page.goto('/admin/projects');
  });

  test('should display a list of projects', async ({ page }) => {
    // Check if the projects table is visible
    await expect(page.locator('table')).toBeVisible();

    // Check if at least one project is listed
    const projectRows = page.locator('table tbody tr');
    await expect(projectRows).toHaveCountGreaterThan(0);
  });

  test('should add a new project', async ({ page }) => {
    // Fill in the project details
    await page.fill('input[placeholder="Project Name"]', 'New Project');
    await page.fill('input[placeholder="Start Date"]', '2023-11-01');
    await page.fill('input[placeholder="End Date"]', '2023-12-01');

    // Click the Add Project button
    await page.click('button:has-text("Add Project")');

    // Verify the new project is added to the list
    const newProjectRow = page.locator('table tbody tr', { hasText: 'New Project' });
    await expect(newProjectRow).toBeVisible();
  });
});
