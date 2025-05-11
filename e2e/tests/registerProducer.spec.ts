import { test, expect, errors } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, disconnect, registerWith, goToProfilePage, loginWith, goToRegisterProducerPage } from "./helper";

test.describe("RegisterProducerPage", () => {
  let userData: {
    title: string;
    lastName: string;
    firstName: string;
    street: string;
    number: string;
    letterbox: string;
    company: string;
    zipCode: string;
    city: string;
    country: string;
    phoneNumber: string;
    email: string;
    password: string;
    confirmPassword?: string;
  };

  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    await goFromHomePageToLoginPage(page);
    await loginWith(page,"manager@terroir.com","Mdp.1234");
    await goToRegisterProducerPage(page);

    userData = {
      title: faker.helpers.arrayElement(["Monsieur", "Madame", "Autre"]),
      lastName: faker.person.lastName(),
      firstName: faker.person.firstName(),
      street: faker.location.streetAddress(),
      number: faker.string.numeric(2),
      company: faker.company.name(),
      letterbox: faker.string.alpha(1),
      zipCode: faker.string.numeric(5),
      city: faker.location.city(),
      country: faker.location.country(),
      phoneNumber: faker.phone.number(),
      email: faker.internet.email(),
      password: "Mdp.1234!",
    };
  });

  test("TC1.1: Should register with valid data", async ({ page }) => {
    await page.locator('input[name="companyName"]').fill(userData.company);
      if(userData.company !== "") {
        errors.TimeoutError;
      }
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      userData.firstName,
      userData.street,
      userData.number,
      userData.letterbox,
      userData.zipCode,
      userData.city,
      userData.country,
      userData.phoneNumber,
      userData.email,
      userData.password
    );
    
    await expect(page.getByTestId("success-alert")).toBeVisible({ timeout: 5000 });
    await expect(page).toHaveURL("/");
    await disconnect(page);
    await goFromHomePageToLoginPage(page);
    await loginWith(page, userData.email, userData.password);
    await expect(page).toHaveURL("/productPage");
  });

  test("TC2.1: Should NOT register with empty fields (except title & lastName)", async ({ page }) => {
    await page.locator('input[name="companyName"]').fill(userData.company);
      if(userData.company !== "") {
        errors.TimeoutError;
      }
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    );

    await expect(page.locator("form")).toBeVisible();
    await expect(page).not.toHaveURL("/");
  });

  test("TC2.2: Should NOT register with empty fields (except firstName & address)", async ({ page }) => {
    await page.locator('input[name="companyName"]').fill(userData.company);
      if(userData.company !== "") {
        errors.TimeoutError;
      }
    await registerWith(
      page,
      "",
      "",
      userData.firstName,
      userData.street,
      userData.number,
      "",
      userData.zipCode,
      userData.city,
      userData.country,
      "",
      "",
      ""
    );

    await expect(page.locator("form")).toBeVisible();
    await expect(page).not.toHaveURL("/");
  });

  test("TC3.1: Should NOT register with invalid password", async ({ page }) => {
    await page.locator('input[name="companyName"]').fill(userData.company);
      if(userData.company !== "") {
        errors.TimeoutError;
      }
    await registerWith(
      page,
      userData.title,
      userData.lastName,
      userData.firstName,
      userData.street,
      userData.number,
      userData.letterbox,
      userData.zipCode,
      userData.city,
      userData.country,
      userData.phoneNumber,
      userData.email,
      "badpass"
    );

    await expect(page.locator("form")).toBeVisible();
    await expect(page).not.toHaveURL("/");
  });

  test("TC4.1: Should NOT register if passwords do not match", async ({ page }) => {
    await page.locator('input[name="companyName"]').fill(userData.company);
      if(userData.company !== "") {
        errors.TimeoutError;
      }
    await page.locator('input[name="title"]').fill(userData.title);
    await page.locator('input[name="lastName"]').fill(userData.lastName);
    await page.locator('input[name="firstName"]').fill(userData.firstName);
    await page.locator('input[name="street"]').fill(userData.street);
    await page.locator('input[name="number"]').fill(userData.number);
    await page.locator('input[name="letterbox"]').fill(userData.letterbox);
    await page.locator('input[name="zipCode"]').fill(userData.zipCode);
    await page.locator('input[name="city"]').fill(userData.city);
    await page.locator('input[name="country"]').fill(userData.country);
    await page.locator('input[name="phoneNumber"]').fill(userData.phoneNumber);
    await page.locator('input[name="email"]').fill(userData.email);
    await page.locator('input[name="password"]').fill("Valid1!");
    await page.locator('input[name="passwordConfirmation"]').fill("Invalid2!");

    await page.locator('button[type="submit"]').click();

    await expect(page.locator("form")).toBeVisible();
    await expect(page).not.toHaveURL("/");
  });
});