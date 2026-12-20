// @ts-check
import { test, expect } from '@playwright/test';

const practiceUrl = 'https://rahulshettyacademy.com/AutomationPractice/';

test.beforeEach(async ({ page }) => {
  await page.goto(practiceUrl);
});

test('all radio buttons are visible and initially unselected', async ({ page }) => {
  const radioGroup = page.getByRole('group', { name: 'Radio Button Example' });
  const radioButtons = radioGroup.getByRole('radio');

  await expect(radioGroup).toBeVisible();
  await expect(radioButtons).toHaveCount(3);
  await expect(radioButtons.nth(0)).toBeVisible();
  await expect(radioButtons.nth(1)).toBeVisible();
  await expect(radioButtons.nth(2)).toBeVisible();

  for (const radioButton of await radioButtons.all()) {
    await expect(radioButton).not.toBeChecked();
  }
});

test('each radio button can be selected', async ({ page }) => {
  const radioButtons = page
    .getByRole('group', { name: 'Radio Button Example' })
    .getByRole('radio');

  for (const radioValue of ['radio1', 'radio2', 'radio3']) {
    const radioButton = page.locator(`input[type="radio"][value="${radioValue}"]`);
    await radioButton.check();
    await expect(radioButton).toBeChecked();
  }

  await expect(radioButtons.nth(0)).not.toBeChecked();
  await expect(radioButtons.nth(1)).not.toBeChecked();
  await expect(radioButtons.nth(2)).toBeChecked();
});

test('selecting one radio button unselects the previously selected option', async ({ page }) => {
  const radio1 = page.locator('input[type="radio"][value="radio1"]');
  const radio2 = page.locator('input[type="radio"][value="radio2"]');

  await radio1.check();
  await expect(radio1).toBeChecked();
  await expect(radio2).not.toBeChecked();

  await radio2.check();
  await expect(radio2).toBeChecked();
  await expect(radio1).not.toBeChecked();
});
