import { Page, errors, expect } from "@playwright/test";

const goFromHomePageToRegisterPage = async (page: Page) => {
  await page.goto("http://localhost:5173/");
  await page.getByText("s'inscrire").click();
  await expect(page).toHaveURL("http://localhost:5173/register");
};

const goFromHomePageToLoginPage = async (page: Page) => {
  await page.goto("http://localhost:5173/");
  await page.getByText("se connecter").click();
  await expect(page).toHaveURL("http://localhost:5173/login");
}

const registerWith = async (page: Page, title: string,lastName: string, firstName: string, street: string, number: string, zipcode: string, city: string, country: string,phoneNumber: string, email: string, password: string) => {
  if(title !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="title"]').fill(title);
  if(lastName !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="lastName"]').fill(lastName);
  if(firstName !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="firstName"]').fill(firstName);
  if(street !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="street"]').fill(street);
  if(number !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="number"]').fill(number);
  if(zipcode !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="zipCode"]').fill(zipcode);
  if(city !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="city"]').fill(city);
  if(country !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="country"]').fill(country);
  if(phoneNumber !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
  if(email !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="email"]').fill(email);
  if(password !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Créer le compte" }).click();
};

const loginWith = async (page: Page, email: string, password: string) => {
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Se connecter" }).click();
}

export { registerWith, goFromHomePageToRegisterPage, goFromHomePageToLoginPage, loginWith };