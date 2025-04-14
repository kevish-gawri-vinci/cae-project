import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { loginWith, goFromHomePageToLoginPage, openPasswordForm, changePassword, registerWith, goFromHomePageToRegisterPage, goToProfilePage } from "./helper";

test.describe("Formulaire de changement de mot de passe", () => {
  const initialPassword = "Mdp.123!";
  const newPassword = "Mdp.1234!";
  let email: string;

  test.beforeEach(async ({ page }) => {
    test.setTimeout(90000);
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
      initialPassword
    );
    await expect(page.getByTestId('success-alert')).toBeVisible({ timeout: 60000 });
    await expect(page).toHaveURL("/login");
    await goFromHomePageToLoginPage(page);
    await loginWith(page, email, initialPassword);
    await expect(page).toHaveURL("/");

    await goToProfilePage(page);
    await openPasswordForm(page);
  });

  test("TC1.1 : Le mot de passe doit contenir au moins 8 caractères", async ({ page }) => {
    await changePassword(page, initialPassword, "Short1!", "Short1!");
    await expect(page.getByText("Le mot de passe doit contenir au moins 8 caractères")).toBeVisible();
  });

  test("TC1.2 : Le mot de passe doit contenir au moins une lettre majuscule", async ({ page }) => {
    await changePassword(page, initialPassword, "password1!", "password1!");
    await expect(page.getByText("Le mot de passe doit contenir au moins une lettre majuscule")).toBeVisible();
  });

  test("TC1.3 : Le mot de passe doit contenir au moins une lettre minuscule", async ({ page }) => {
    await changePassword(page, initialPassword, "PASSWORD1!", "PASSWORD1!");
    await expect(page.getByText("Le mot de passe doit contenir au moins une lettre minuscule")).toBeVisible();
  });

  test("TC1.4 : Le mot de passe doit contenir au moins un chiffre", async ({ page }) => {
    await changePassword(page, initialPassword, "Password!", "Password!");
    await expect(page.getByText("Le mot de passe doit contenir au moins un chiffre")).toBeVisible();
  });

  test("TC1.5 : Le mot de passe doit contenir au moins un caractère spécial", async ({ page }) => {
    await changePassword(page, initialPassword, "Password1", "Password1");
    await expect(page.getByText("Le mot de passe doit contenir au moins un caractère spécial")).toBeVisible();
  });

  test("TC1.6 : Le champ 'Confirmer le mot de passe' doit correspondre au mot de passe", async ({ page }) => {
    await changePassword(page, initialPassword, newPassword, "DifferentPassword!");
    await expect(page.getByText("Les mots de passe ne correspondent pas")).toBeVisible();
  });

  test("TC1.7 : L'utilisateur peut changer son mot de passe avec succès", async ({ page }) => {
    await changePassword(page, initialPassword, newPassword, newPassword);
    await expect(page.getByTestId('success-alert')).toBeVisible();
  });
});
