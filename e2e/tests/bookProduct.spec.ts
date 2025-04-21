import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, goToAddBatchPage, loginWith, selectImageFromGallery, Changebatchpicture, goToMyReservationPage} from "./helper";


test.describe("bookProduct", () => {
  const pickingDateFalse = faker.date.future().toISOString().split('T')[0];
  let pickingDateTrue: string;
  do {
    const date = faker.date.future();
    const day = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    if (day === 2 || day === 4) { // 2 = Tuesday, 4 = Thursday
      pickingDateTrue = date.toISOString().split("T")[0];
      break;
    }
  } while (true);

    test.beforeEach(async ({ page }) => {
      page.on('dialog', dialog => dialog.dismiss());
      await goFromHomePageToLoginPage(page);
      await loginWith(page, "customer@terroir.com", "Mdp.1234");
    });

    test("should book a product", async ({ page }) => {
      test.setTimeout(60000);
      await page.getByTestId('Augmenter la quantité').first().click();
      await page.getByTestId('add-to-basket').first().click();
      await page.getByTestId("basket-icon").click();
      await page.getByTestId("Finaliser la réservation").click();
      await expect(page).toHaveURL("/booking");
      await page.fill('[data-testid="date-picker"] input', pickingDateTrue);
      await page.mouse.click(0, 0);
      await page.getByText("Confirmer la réservation").click();
      await page.mouse.click(0, 0)
      await expect(page).toHaveURL("/");
    });

    test("should not book a product with an invalid date", async ({ page }) => {
      await page.getByTestId('Augmenter la quantité').first().click();
      await page.getByTestId('add-to-basket').first().click();
      await page.getByTestId("basket-icon").click();
      await page.getByTestId("Finaliser la réservation").click();
      await expect(page).toHaveURL("/booking");
  
      await page.fill('[data-testid="date-picker"] input', pickingDateFalse);
      await page.mouse.click(0, 0);
      await page.getByText("Confirmer la réservation").click();
  
      await expect(page).toHaveURL("/booking");
    });

    test("should display empty basket message when no product is added", async ({ page }) => {
      await page.getByTestId("basket-icon").click();
      await page.getByText("Votre panier est vide.");
    });

    test("should add a product, open the basket, and remove the item", async ({ page }) => {
      await page.getByTestId('Augmenter la quantité').first().click();
      await page.getByTestId('add-to-basket').first().click();
      await page.getByTestId("basket-icon").click();
      
      await page.getByTestId("remove-from-basket").click();
      
      const emptyMessage = await page.getByText("Votre panier est vide.");
      await expect(emptyMessage).toBeVisible();
    });

    test("should cancel a reservation", async ({ page }) => {
      await page.getByTestId('Augmenter la quantité').first().click();
      await page.getByTestId('add-to-basket').first().click();
      await page.getByTestId("basket-icon").click();
      await page.getByTestId("Finaliser la réservation").click();
      await expect(page).toHaveURL("/booking");
      await page.fill('[data-testid="date-picker"] input', pickingDateTrue);
      await page.mouse.click(0, 0);
      await page.getByText("Confirmer la réservation").click();
      await expect(page).toHaveURL("/");
  
      await goToMyReservationPage(page);
  
      await page.getByTestId("cancel-reservation").first().click();
      await expect(page.getByText("Annulée").first()).toBeVisible();
    
    });

});