import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToRegisterPage, registerWith } from "./helper";

test.describe("Register", () => {
  test.beforeEach(async ({ page }) => {
    goFromHomePageToRegisterPage(page);
  });

  test("TC1.1: should register a new user when valid data", async ({
    page,
  }) => {
    const lastName = faker.person.lastName();
    const firstName = faker.person.firstName();
    const street = faker.location.street();
    const number = faker.location.buildingNumber();
    const zipcode = faker.location.zipCode();
    const city = faker.location.city();
    const phoneNumber = faker.phone.number();
    const email = faker.internet.email();
    const password = faker.internet.password();
    await registerWith(page, lastName, firstName, street, number, zipcode, city, phoneNumber, email, password);

  });

  test("TC2.1: should not register a new user when existing data", async ({
    page,
  }) => {
    const lastName = "Shepard";
    const firstName = "John";
    const street = "rue de la Citadel";
    const number = "7";
    const zipcode = "12345"; 
    const city = "Citadel";
    const phoneNumber = "1234567890";
    const email = "john.shepardN7@alliance.com";
    const password = "Normandy";
    await registerWith(page, lastName, firstName, street, number, zipcode, city, phoneNumber, email, password);

    goFromHomePageToRegisterPage(page);

    await registerWith(page, lastName, firstName, street, number, zipcode, city, phoneNumber, email, password);

    // Check in the console for the error message
    const message = await page.waitForEvent(
      "console",
      (msg) => msg.type() === "error"
    );

  });
});