import { test, expect } from "@playwright/test";
import { loginWith, goFromHomePageToLoginPage, openPasswordForm,changePassword } from "./helper";

test.describe("Change password", () => {
  
  test.beforeEach(async ({ page }) => {
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "marie.dubois89@valmont.be", "Mdp.123!");
    await expect(page).toHaveURL("/");
    await page.getByText("Mon profil").click();
    await expect(page).toHaveURL("/profile");
    await openPasswordForm(page);
  });
  
  test("TC1.1: User must change password and succeed", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "Mdp.1234!", "Mdp.1234!");
    await expect(page.getByText("Mot de passe changé avec succès.")).toBeVisible();
    await expect(page.getByText("Mon profil")).toBeVisible();
    await page.reload();
    await expect(page.getByText("Mon profil")).toBeVisible();
  });

  test("TC1.2: User cannot change password with incorrect current password", async ({ page }) => {
    await changePassword(page, "IncorrectPassword", "Mdp.1234!", "Mdp.1234!");
    await expect(page.getByText("Mot de passe actuel incorrect")).toBeVisible();
  });

  test("TC1.3: User cannot change password if new password and confirm password do not match", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "Mdp.1234!", "Mdp.12345!");
    await expect(page.getByText("Les mots de passe ne correspondent pas")).toBeVisible();
  });

  test("TC1.4: User cannot change password with weak new password", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "weakpassword", "weakpassword");
    await expect(page.getByText("Le mot de passe est trop faible")).toBeVisible();
  });

  test("TC1.5: User cannot change password if current password is empty", async ({ page }) => {
    await changePassword(page, "", "Mdp.1234!", "Mdp.1234!");
    await expect(page.getByText("Le mot de passe actuel ne peut pas être vide")).toBeVisible();
  });

  test("TC2.1: User cannot change password with empty new password", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "", "");
    await expect(page.getByText("Le nouveau mot de passe ne peut pas être vide")).toBeVisible();
  });

  test("TC2.2: User cannot change password with empty confirm password", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "Mdp.1234!", "");
    await expect(page.getByText("La confirmation du mot de passe est obligatoire")).toBeVisible();
  });

  test("TC2.3: User cannot change password with invalid email", async ({ page }) => {
    await loginWith(page, "incorrect.email@domain.com", "Mdp.123!");
    await expect(page.getByText("Utilisateur non trouvé")).toBeVisible();
  });

  test("TC2.4: User cannot change password with incorrect format in the new password", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "short", "short");
    await expect(page.getByText("Le mot de passe doit contenir au moins 8 caractères, avec des chiffres, des lettres et des symboles")).toBeVisible();
  });

  test("TC2.5: User cannot change password with a password that is too similar to the old one", async ({ page }) => {
    await changePassword(page, "Mdp.123!", "Mdp.123!", "Mdp.123!");
    await expect(page.getByText("Le mot de passe ne peut pas être identique à l'ancien mot de passe")).toBeVisible();
  });

  test("TC2.6: User cannot change password without being logged in", async ({ page }) => {
    await page.reload();
    await page.evaluate(() => {
      localStorage.removeItem('user-token');
    });
    await openPasswordForm(page);
    await expect(page.getByText("Veuillez vous connecter")).toBeVisible();
  });
});
