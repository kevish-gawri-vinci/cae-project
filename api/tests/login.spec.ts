import { test, expect } from "@playwright/test";
import { goFromHomePageToRegisterPage, registerWith, goFromHomePageToLoginPage, loginWith } from "./helper";

test.describe("Login", () => {
    test.beforeEach(async ({ page }) => {
      goFromHomePageToLoginPage(page);
    });

    test("TC1.1: should login a user when valid data", async ({
      page,
    }) => {
      const email = "john.shepardN7@alliance.com";
        const password = "Normandy";
        await loginWith(page, email, password);
    });
    test("TC2.1: should not login a user when invalid data", async ({
        page,
        }) => {
        const email = "sylvain.levy@villebrequin.fr";
        const password = "contrat";
        await loginWith(page, email, password);
    });
});

