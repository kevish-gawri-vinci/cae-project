import { test, expect } from "@playwright/test";
import { goFromHomePageToLoginPage, loginWith } from "./helper";

test.describe("Login", () => {
    test.beforeEach(async ({ page }) => {
      goFromHomePageToLoginPage(page);
    });

    test("TC1.1: should login a user when valid data", async ({
      page,
    }) => {
      const email = "marie.dubois89@valmont.be";
        const password = "Mdp.123!";
        await loginWith(page, email, password);
        await expect(page).toHaveURL("/");
    });
    test("TC2.1: should not login a user when invalid data", async ({
        page,
        }) => {
        const email = "sylvain.levy@villebrequin.fr";
        const password = "contrat";
        await loginWith(page, email, password);
        await expect(page.getByText("Une erreur est survenue.")).toBeVisible();
    });
});

