import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToRegisterPage, registerWith } from "./helper";

test.describe("Register", () => {
  let email: string;
  let password: string;
  let userData: {
    title: string;
    lastName: string;
    firstName: string;
    street: string;
    number: string;
    zipcode: string;
    letterbox: string;
    city: string;
    country: string;
    phoneNumber: string;
  };

  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    // Generate dynamic user data before each test
    userData = {
      title: faker.helpers.arrayElement(["Monsieur", "Madame"]),
      lastName: faker.person.lastName(),
      firstName: faker.person.firstName(),
      street: faker.location.streetAddress(),
      number: faker.string.numeric(2),
      zipcode: faker.string.numeric(5),
      letterbox: faker.string.alpha(1),
      city: faker.location.city(),
      country: "Belgique",
      phoneNumber: faker.phone.number("+32 ### ## ## ##"),
    };

    email = faker.internet.email({ firstName: userData.firstName, lastName: userData.lastName });
    password = "Mdp.123!";

    await goFromHomePageToRegisterPage(page);
  });

  test("TC1.1: should register a new user when valid data", async ({ page }) => {
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      userData.firstName,
      userData.street,
      userData.number,
      userData.letterbox,
      userData.zipcode,
      userData.city,
      userData.country,
      userData.phoneNumber,
      email,
      password
    );
    await expect(page.getByTestId('success-alert')).toBeVisible({ timeout: 60000 });
    await expect(page).toHaveURL("/login");
  });

  test("TC2.1: should not register a new user when empty data except title & lastname", async ({ page }) => {
    await registerWith(page, userData.title, userData.lastName, "", "", "", "", "", "", "", "", "", "");
     await page.waitForTimeout(500);
    
    expect(page.url()).not.toContain("/login");
    
    await expect(page.locator('form')).toBeVisible();
  });

  test("TC2.2: should not register a new user when empty data except firstName & address fields", async ({ page }) => {
    await registerWith(page, "", "", userData.firstName, userData.street, userData.number, "", userData.zipcode, userData.city, userData.country, "", "", "");
    await page.waitForTimeout(500);
    
    expect(page.url()).not.toContain("/login");
    
    await expect(page.locator('form')).toBeVisible();
  });

  test("TC2.3: should register a new user when valid data", async ({ page }) => {
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      userData.firstName,
      userData.street,
      userData.number,
      userData.letterbox,
      userData.zipcode,
      userData.city,
      userData.country,
      userData.phoneNumber,
      email,
      password
    );
    await expect(page.getByTestId('success-alert')).toBeVisible({ timeout: 60000 });
    await expect(page).toHaveURL("/login");
  });

  test("TC3.1: should not register when password doesn't meet requirements", async ({ page }) => {
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      userData.firstName,
      userData.street,
      userData.number,
      userData.letterbox,
      userData.zipcode,
      userData.city,
      userData.country,
      userData.phoneNumber,
      email,
      "password"
    );
    await expect(page.locator("form")).toBeVisible();
    expect(page.url()).not.toContain("/login");
  });

  test("TC4.2: should show error when passwords don't match", async ({ page }) => {
    await page.locator('input[name="title"]').fill(userData.title);
    await page.locator('input[name="lastName"]').fill(userData.lastName);
    await page.locator('input[name="firstName"]').fill(userData.firstName);
    await page.locator('input[name="street"]').fill(userData.street);
    await page.locator('input[name="number"]').fill(userData.number);
    await page.locator('input[name="zipCode"]').fill(userData.zipcode);
    await page.locator('input[name="city"]').fill(userData.city);
    await page.locator('input[name="country"]').fill(userData.country);
    await page.locator('input[name="phoneNumber"]').fill(userData.phoneNumber);
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill("Password1!");
    await page.locator('input[name="passwordConfirmation"]').fill("DifferentPassword1!");
    
    await page.locator('button[type="submit"]').click();
    
    await expect(page.locator("form")).toBeVisible();
    expect(page.url()).not.toContain("/login");
  });
});
