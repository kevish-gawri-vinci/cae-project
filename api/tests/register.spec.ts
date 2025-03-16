import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToRegisterPage, registerWith } from "./helper";

test.describe("Register", () => {
  test.beforeEach(async ({ page }) => {
    await goFromHomePageToRegisterPage(page);
  });

  test("TC1.1: should register a new user when valid firstname, lastname, address, gsmnum, email, and password", async ({
    page,
  }) => {
    const lastname = faker.person.lastName();
    const firstname = faker.person.firstName();
    const address = faker.location.streetAddress();
    const gsmnum = faker.phone.number();
    const email = faker.internet.email();
    const password = faker.internet.password();
    
    await registerWith(page, lastname, firstname, address, gsmnum, email, password);

    await expect(page.getByText(`Hello dear ${firstname}`)).toBeVisible();
  });

  test("TC2.1: should not register a new user when using an existing email", async ({
    page,
  }) => {
    // Generate a fixed email to ensure uniqueness across both registrations
    const lastname = faker.person.lastName();
    const firstname = faker.person.firstName();
    const address = faker.location.streetAddress();
    const gsmnum = faker.phone.number();
    const email = faker.internet.email();
    const password = faker.internet.password();

    // First registration
    await registerWith(page, lastname, firstname, address, gsmnum, email, password);
    await expect(page.getByText(`Hello dear ${firstname}`)).toBeVisible();

    // Logout
    await page.getByText("se déconnecter").click();

    // Go back to register page
    await goFromHomePageToRegisterPage(page);

    // Try registering again with the same email
    await registerWith(page, faker.person.lastName(), faker.person.firstName(), faker.location.streetAddress(), faker.phone.number(), email, faker.internet.password());

    // Check in the console for the error message
    const message = await page.waitForEvent(
      "console",
      (msg) => msg.type() === "error"
    );

    // Check for specific error message (HTTP 409 Conflict)
    expect(message.text()).toContain("409");
  });
});
