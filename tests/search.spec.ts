import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/search-page";

test("search page renders", async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await expect(searchPage.searchInput).toBeVisible();
});

test("Search bar lets user type and submit, then returns expected result", async ({ page }) => {
//simulate the user typing 'Breakfast Frittada' into the search bar, then clicking on the search icon
//verify that the first result is the 'Breakfast Egg Muffins', also called Frittada.

  const searchPage = new SearchPage(page);

  await page.locator('#searchInput').click();
  await page.getByRole('textbox', { name: 'Enter search text here and' }).fill('Breakfast Frittada');
  await page.goto('https://sallysbakingaddiction.com/#search/q=Breakfast%20Frittada');
  await expect(page.getByRole('link', { name: 'Top results Show all Show all' })).toBeVisible();
  await expect(page.locator('slick-template-cell').filter({ hasText: 'Breakfast Egg Muffins (Frittata Muffins) ' }).locator('#name')).toBeVisible();
});