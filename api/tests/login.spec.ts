import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, loginWith, registerWith } from "./helper";

test.describe("Login", () => {
  let email: string;
  let password: string;

  test.beforeEach(async ({ page }) => {
    goFromHomePageToLoginPage(page);
  });

  test.beforeAll(async ({ page }) => {
    const lastname = faker.person.lastName();
    const firstname = faker.person.firstName();
    const address = faker.location.streetAddress();
    const gsmnum = faker.phone.number();
    email = faker.internet.email();
    password = faker.internet.password();

   
    await goFromHomePageToLoginPage(page);
    await registerWith(page, lastname, firstname, address, gsmnum, email, password);
    await page.getByText("se déconnecter").click(); 
  });

  test("TC1: should login successfully with valid credentials", async ({ page }) => {
    await loginWith(page, email, password);

    // Verify that the user is successfully logged in
    await expect(page.getByText("Welcome back!")).toBeVisible();
  });

  test("TC2: should not login with an incorrect password", async ({ page }) => {
    await loginWith(page, email, "wrongpassword");

    // Verify that an error message is displayed
    await expect(page.getByText("Invalid email or password")).toBeVisible();
  });

  test("TC3: should not login with a non-existent email", async ({ page }) => {
    await loginWith(page, faker.internet.email(), password);

    // Verify that an error message is displayed
    await expect(page.getByText("Invalid email or password")).toBeVisible();
  });
});
