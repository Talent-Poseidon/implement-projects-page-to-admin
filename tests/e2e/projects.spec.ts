import { test, expect } from '@playwright/test';

// Test the Projects Page functionality

test.describe('Projects Page', () => {
  test.beforeEach(async ({ page }) => {
    // Assuming there's a login function to authenticate as admin
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForNavigation();
  });

  test('should display a list of projects', async ({ page }) => {
    await page.goto('/admin/projects');
    const projectRows = await page.$$('table tbody tr');
    expect(projectRows.length).toBeGreaterThan(0);
  });

  test('should allow adding a new project', async ({ page }) => {
    await page.goto('/admin/projects');
    await page.fill('input[placeholder="Project Name"]', 'New Project');
    await page.fill('input[placeholder="Start Date"]', '2023-01-01');
    await page.fill('input[placeholder="End Date"]', '2023-12-31');
    await page.click('button:has-text("Add Project")');

    // Verify the new project is added
    const newProject = await page.$$('text=New Project');
    expect(newProject.length).toBe(1);
  });
});