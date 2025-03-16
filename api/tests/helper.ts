import { Page, expect } from "@playwright/test";

/**
 * Navigate from the home page to the register page
 */
const goFromHomePageToRegisterPage = async (page: Page) => {
  await page.goto("http://localhost:5173/");
  await page.getByText("créer un utilisateur").click();
  await expect(page).toHaveURL("http://localhost:5173/register");
};

/**
 * Register a new user with provided credentials
 */
const registerWith = async (
  page: Page,
  lastname: string,
  firstname: string,
  address: string,
  gsmnum: string,
  email: string,
  password: string
) => {
  await page.fill("#lastname", lastname);
  await page.fill("#firstname", firstname);
  await page.fill("#address", address);
  await page.fill("#gsmnum", gsmnum);
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.getByRole("button", { name: "Créer le compte" }).click();
};

/**
 * Navigate from the home page to the login page
 */
const goFromHomePageToLoginPage = async (page: Page) => {
  await page.goto("http://localhost:5173/");
  await page.getByText("se connecter").click();
  await expect(page).toHaveURL("http://localhost:5173/login");
};

/**
 * Login with the provided credentials
 */
const loginWith = async (page: Page, email: string, password: string) => {
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.getByRole("button", { name: "Se connecter" }).click();
};

export { goFromHomePageToRegisterPage, registerWith, goFromHomePageToLoginPage, loginWith };
