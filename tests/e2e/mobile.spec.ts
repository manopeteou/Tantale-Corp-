// Ce parcours couvre le menu sur le profil mobile Chromium de Playwright.
// Les tests restent limités à la navigation et n’interagissent pas avec les services.
import { expect, test } from "@playwright/test";

test("ouvre et ferme le menu mobile lors d’une navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Ouvrir le menu de navigation" })
    .click();

  const navigation = page.getByRole("navigation", {
    name: "Navigation principale",
  });
  await expect(
    navigation.getByRole("link", { name: "Services" }),
  ).toBeVisible();
  await navigation.getByRole("link", { name: "Services" }).click();

  await expect(page).toHaveURL(/\/services$/u);
  await expect(
    page.getByRole("button", { name: "Ouvrir le menu de navigation" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
