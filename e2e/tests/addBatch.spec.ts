/*import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, goToAddBatchPage, loginWith, disconnect } from "./helper";

test.describe("AddProductBatchPage", () => {
  let productData: {
    productName: string;
    description: string;
    productType: string;
    unit: string;
    availabilityDate: string;
    quantity: string;
    price: string;
    image: File;
  };

  test.beforeEach(async ({ page }) => {
    test.setTimeout(10000);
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
      image: faker.image,
    };
  });

  test("should allow a producer to add a valid product batch", async ({ page }) => {
    await page.locator('[data-testid="product-name"] input').fill(productData.productName);
    await page.fill('textarea[name="description"]', productData.description);
    await page.click('[data-testid="product-type-select"]');
    await page.click('.MuiMenuItem-root:has-text("Fruit")');
    await page.click('[data-testid="unit-select"]');
    await page.click('.MuiMenuItem-root:has-text("Kilo")');
    await page.fill('input[name="availabilityDate"]', productData.availabilityDate);
    await page.fill('input[name="quantity"]', productData.quantity);
    await page.fill('input[name="price"]', productData.price);

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL('/');
    await expect(page.locator('text=Lot ajouté avec succès')).toBeVisible();
  });

  test("should show an error when required fields are empty", async ({ page }) => {
    await page.fill('[data-testid="product-name"]', productData.productName);
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Ce champ est obligatoire')).toBeVisible();
  });

  test("should show error when image is not valid", async ({ page }) => {
    await page.setInputFiles('input[name="image"]', 'path/to/invalid-file.txt');

    await page.fill('[data-testid="product-name"]', productData.productName);
    await page.fill('textarea[name="description"]', productData.description);
    await page.selectOption('select[name="productType"]', productData.productType);
    await page.selectOption('select[name="unit"]', productData.unit);
    await page.fill('input[name="availabilityDate"]', productData.availabilityDate);
    await page.fill('input[name="quantity"]', productData.quantity);
    await page.fill('input[name="price"]', productData.price);

    await page.click('button[type="submit"]');

    await expect(page.locator('text=Le fichier n’est pas un format valide')).toBeVisible();
  });

  test("should show login prompt for unauthenticated users", async ({ page }) => {
    await disconnect(page);

    await goToAddBatchPage(page);

    await expect(page.locator('text=Connectez vous !')).toBeVisible();
  });

  test("should display error messages for server errors", async ({ page }) => {
    await page.route('/api/batch', (route) => route.abort());

    await page.fill('[data-testid="product-name"]', productData.productName);
    await page.fill('textarea[name="description"]', productData.description);
    await page.selectOption('select[name="productType"]', productData.productType);
    await page.selectOption('select[name="unit"]', productData.unit);
    await page.fill('input[name="availabilityDate"]', productData.availabilityDate);
    await page.fill('input[name="quantity"]', productData.quantity);
    await page.fill('input[name="price"]', productData.price);
    await page.setInputFiles('input[name="image"]', productData.image);

    await page.click('button[type="submit"]');
    await expect(page.locator('text=Erreur du serveur')).toBeVisible();
  });
});
*/