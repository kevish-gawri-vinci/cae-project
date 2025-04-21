import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, loginWith, registerWith, goFromHomePageToRegisterPage } from "./helper";

test.describe("Login", () => {
  let email: string;
  const password = "Mdp.123!";

  test.beforeEach(async ({ page }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    email = faker.internet.email({ firstName, lastName });

    await goFromHomePageToRegisterPage(page);
    await registerWith(
      page,
      "Mme",
      lastName,
      firstName,
      "Rue de la Paix",
      "123",
      "75000",
      "A",
      "Paris",
      "FR",
      "0123456789",
      email,
      password
    );

    await goFromHomePageToLoginPage(page);
  });

  test("TC1.1 : should login a user when valid data", async ({ page }) => {
    await loginWith(page, "customer@terroir.com", "Mdp.1234");
    await expect(page).toHaveURL("/");
  });

  test("TC2.1 : should not login a user when invalid data", async ({ page }) => {
    await loginWith(page, "utilisateur.inexistant@test.com", "mauvaismdp");
    await expect(page.getByText("Une erreur est survenue.")).toBeVisible();
  });
});
