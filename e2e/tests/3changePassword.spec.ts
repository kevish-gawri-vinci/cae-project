import { test, expect } from "@playwright/test";
import { loginWith, goFromHomePageToLoginPage, openPasswordForm, changePassword, registerWith, goFromHomePageToRegisterPage } from "./helper";

test.describe("Change Password Form", () => {
  const initialPassword = "Mdp.123!";
  const newPassword = "Mdp.1234!";
  const email = "marie.dubois89@valmont.be";

  test.beforeEach(async ({ page }) => {
    await goFromHomePageToLoginPage(page);
    await loginWith(page, email, initialPassword);
    await expect(page).toHaveURL("/login");
    await expect(page).toHaveURL("/");  
    await page.getByText("My Profile").click();
    await expect(page).toHaveURL("/profile");
    await openPasswordForm(page);
  });

  test("TC1.1 : The password must contain at least 8 characters", async ({ page }) => {
    await changePassword(page, initialPassword, "Short1!", "Short1!");
    await expect(page.getByText("The password must contain at least 8 characters")).toBeVisible();
  });

  test("TC1.2 : The password must contain at least one uppercase letter", async ({ page }) => {
    await changePassword(page, initialPassword, "password1!", "password1!");
    await expect(page.getByText("The password must contain at least one uppercase letter")).toBeVisible();
  });

  test("TC1.3 : The password must contain at least one lowercase letter", async ({ page }) => {
    await changePassword(page, initialPassword, "PASSWORD1!", "PASSWORD1!");
    await expect(page.getByText("The password must contain at least one lowercase letter")).toBeVisible();
  });

  test("TC1.4 : The password must contain at least one digit", async ({ page }) => {
    await changePassword(page, initialPassword, "Password!", "Password!");
    await expect(page.getByText("The password must contain at least one digit")).toBeVisible();
  });

  test("TC1.5 : The password must contain at least one special character", async ({ page }) => {
    await changePassword(page, initialPassword, "Password1", "Password1");
    await expect(page.getByText("The password must contain at least one special character")).toBeVisible();
  });

  test("TC1.6 : The 'Confirm password' field must match the password", async ({ page }) => {
    await changePassword(page, initialPassword, newPassword, "DifferentPassword!");
    await expect(page.getByText("The passwords do not match")).toBeVisible();
  });

  test("TC1.7 : The user can successfully change their password", async ({ page }) => {
    await changePassword(page, initialPassword, newPassword, newPassword);
    await expect(page.getByText("Password successfully changed")).toBeVisible();
  });
});
