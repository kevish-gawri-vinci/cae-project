import { Page, expect } from "@playwright/test";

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

const registerWith = async (page: Page, lastName: string, firstName: string, street: string, number: string, zipcode: string, city: string, phoneNumber: string, email: string, password: string) => {
  await page.locator('input[name="lastName"]').fill(lastName);
  await page.locator('input[name="firstName"]').fill(firstName);
  await page.locator('input[name="street"]').fill(street);
  await page.locator('input[name="number"]').fill(number);
  await page.locator('input[name="zipCode"]').fill(zipcode);
  await page.locator('input[name="city"]').fill(city);
  await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Créer le compte" }).click();
};

const loginWith = async (page: Page, email: string, password: string) => {
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Se connecter" }).click();
}

export { registerWith, goFromHomePageToRegisterPage, goFromHomePageToLoginPage, loginWith };