import { test, expect } from "@playwright/test";
import { loginWith, goFromHomePageToLoginPage, openPasswordForm, changePassword, registerWith, goFromHomePageToRegisterPage } from "./helper";

test.describe("Formulaire de changement de mot de passe", () => {
  const initialPassword = "Mdp.123!";
  const newPassword = "Mdp.1234!";
  
  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await goFromHomePageToRegisterPage(page);
    await registerWith(page, "Mme", "test", "test", "Rue", "1", "1", "A", "Bxl", "Be", "3654312356", "test@test.be", initialPassword);
    
    await context.close();
  });


  test.beforeEach(async ({ page }) => {
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "test@test.be", initialPassword);
    await expect(page).toHaveURL("/");
    await page.getByText("Mon profil").click();
    await expect(page).toHaveURL("/profile");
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
    await expect(page.getByText("Mot de passe changé avec succès")).toBeVisible();

    await page.getByText("Se déconnecter").click();
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "test@test.be", newPassword);
    await expect(page).toHaveURL("/");
  });
});
