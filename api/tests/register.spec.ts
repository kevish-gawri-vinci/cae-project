import { test, expect } from "@playwright/test";

test.describe("Register", () => {
  test("TC1.1: should register a new user when valid firstname,lastname,adress,gsmnum,email and pasword", async ({
    page,
  }) => {
    const lastname = "Van Bellinghen";
    const firstname = "Brandon";
    const adress = "rue de la station";
    const gsmnum = "0477777777";
    const email = "brandon.vanbellinghen@student.vinci.be";
    const password = "123456";

    await page.goto("http://localhost:5173/");

    await page.getByText("créer un utilisateur").click();

    await expect(page).toHaveURL("http://localhost:5173/register");

    await page.fill("#lastname", lastname);
    await page.fill("#firstname", firstname);
    await page.fill("#adress", adress);
    await page.fill("#gsmnum", gsmnum);
    await page.fill("#email", email);
    await page.fill("#password", password);
    await page.getByRole("button", { name: "Créer le compte" }).click();

    await expect(page.getByText(`Hello dear ${firstname}`)).toBeVisible();
  });
});