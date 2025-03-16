import { Page, expect } from "@playwright/test";

const goFromHomaPageToRegisterPage = async (page: Page) => {
  await page.goto("http://localhost:5173/");
  await page.getByText("créer un utilisateur").click();
  await expect(page).toHaveURL("http://localhost:5173/register");
};

const registerWith = async (page: Page, lastname: string, firstname: string, adress: string, gsmnum: string, email: string, password: string) => {
  await page.fill("#lastname", lastname);
  await page.fill("#firstname", firstname);
  await page.fill("#adress", adress);
  await page.fill("#gsmnum", gsmnum);
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.getByRole("button", { name: "Créer le compte" }).click();
};

export { goFromHomaPageToRegisterPage, registerWith };