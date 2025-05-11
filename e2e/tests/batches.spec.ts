import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, goToAddBatchPage, loginWith, disconnect, selectImageFromGallery, Changebatchpicture} from "./helper";


test.describe("Batches", () => {
  let productData: {
    productName: string;
    description: string;
    productType: string;
    unit: string;
    availabilityDate: string;
    quantity: string;
    price: string;
    image: string;
  };

  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "producer@terroir.com", "Mdp.1234");
    await goToAddBatchPage(page);

    productData = {
      productName: faker.commerce.productName(),
      description: faker.lorem.sentence(),
      productType: "fruit",
      unit: "kg",
      availabilityDate: faker.date.future().toISOString().split('T')[0],
      quantity: faker.datatype.number({ min: 1, max: 100 }).toString(),
      price: faker.commerce.price(),
      image: "assets/test-image.jpg",
    };
  });

  test("should allow a producer to add a valid product batch and a new image", async ({ page }) => {
    test.setTimeout(60000);
    await page.locator('[data-testid="product-name"] input').fill(productData.productName);
    await page.fill('textarea[name="description"]', productData.description);
    await page.click('[data-testid="product-type-select"]');
    await page.click('.MuiMenuItem-root:has-text("Fruit")');
    await page.click('[data-testid="unit-select"]');
    await page.click('.MuiMenuItem-root:has-text("Kilo")');
    await page.fill('input[name="availabilityDate"]', productData.availabilityDate);
    await page.fill('input[name="quantity"]', productData.quantity);
    await page.fill('input[name="price"]', productData.price);
    await page.setInputFiles('input[type="file"]', productData.image);
    await page.getByText("Voir l'image").click();
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/productPage', { timeout: 15000 });

    // await page.getByText("Mes lots").click();
    // await expect(page).toHaveURL("/productPage");
    await expect(page.getByText(productData.productName)).toBeVisible({ timeout: 60000 });
  });

  test("should allow a producer to add a valid product batch and an image in gallery", async ({ page }) => {
    test.setTimeout(60000);
    await page.locator('[data-testid="product-name"] input').fill(productData.productName);
    await page.fill('textarea[name="description"]', productData.description);
    await page.click('[data-testid="product-type-select"]');
    await page.click('.MuiMenuItem-root:has-text("Fruit")');
    await page.click('[data-testid="unit-select"]');
    await page.click('.MuiMenuItem-root:has-text("Kilo")');
    await page.fill('input[name="availabilityDate"]', productData.availabilityDate);
    await page.fill('input[name="quantity"]', productData.quantity);
    await page.fill('input[name="price"]', productData.price);
  
    await selectImageFromGallery(page, "Pomme", false);
    await page.getByText("Voir l'image").click();
  
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/productPage');
    // await page.getByText("Mes lots").click();
    // await expect(page).toHaveURL("/productPage");
    await expect(page.getByText(productData.productName)).toBeVisible({ timeout: 60000 });
  });

  test("should show an error when required fields are empty", async ({ page }) => {
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Champs invalides')).toBeVisible();
  });

  test("should see previous batches", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await page.getByText("Passés").click();
    await page.getByText("Baguette tradition").first().scrollIntoViewIfNeeded();
    await expect(page.getByText("Baguette tradition").first()).toBeVisible();
  });

  test("should change batch picture from Gallery", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await Changebatchpicture(page,"Haricot Mistik");	
  });

  test("should change batch picture with new picture", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await page.getByText("Modifier l'image").first().click();
    await page.setInputFiles('input[type="file"]', productData.image);
    await page.getByText("Soumettre").click();
    await expect(page).toHaveURL('/productPage');
  });

  test("should accept a batch", async ({ page }) => {
    await page.getByTestId("logo").click();
    await disconnect(page);
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "manager@terroir.com", "Mdp.1234");
    await page.getByText("Lots").click();
    await page.getByText("Demande de lots").click();
    const batchName = await page.getByTestId("product-name").first().innerText();
    await page.getByText("accepter").first().click();
    await page.getByText("Lots").click();
    await page.getByText("Réception de lot").click();
    await page.getByText(batchName).first().scrollIntoViewIfNeeded();
    await expect(page.getByText(batchName).first()).toBeVisible({ timeout: 60000 });
  });

  test("should refuse a batch", async ({ page }) => {
    await page.getByTestId("logo").click();
    await disconnect(page);
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "manager@terroir.com", "Mdp.1234");
    await page.getByText("Lots").click();
    await page.getByText("Demande de lots").click();
    const batchName = await page.getByTestId("product-name").first().innerText();
    await page.getByText("refuser").first().click();
    await page.getByTestId("reason-textarea").fill("Pas de raison");
    await page.getByText("Valider").click();
    await page.waitForTimeout(5000);
    await expect(page.getByText(batchName)).not.toBeVisible({ timeout: 60000 });
  });

  test("should receive a batch", async ({ page }) => {
    await page.getByTestId("logo").click();
    await disconnect(page);
    await goFromHomePageToLoginPage(page);
    await loginWith(page, "manager@terroir.com", "Mdp.1234");
    await page.getByText("Lots").click();
    await page.getByText("Réception de lot").click();
    const batchDescription = await page.getByTestId("description").first().innerText();
    await page.getByText("Confirmer la livraison").first().click();
    await page.getByTestId("logo").click();
    await page.reload();
    await expect(page.getByText(batchDescription).first()).toBeVisible();

  });


});
