import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomePageToLoginPage, goToAddBatchPage, loginWith, selectImageFromGallery, Changebatchpicture} from "./helper";


test.describe("AddProductBatchPage", () => {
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
    await expect(page).toHaveURL('/');

    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await expect(page.getByText(productData.productName)).toBeVisible();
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
  
    await selectImageFromGallery(page, "Pomme");
  
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/');
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await expect(page.getByText(productData.productName)).toBeVisible();
  });

  test("should show an error when required fields are empty", async ({ page }) => {
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Champs invalides')).toBeVisible();
  });

  test("should see previous batches", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await page.getByText("Passés").click();
    await expect(page.getByText("Baguette tradition")).toBeVisible();
  });

  test("should change batch picture from Gallery", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await Changebatchpicture(page,"pomme");	
  });

  test("should change hange batch picture with new picture", async ({ page }) => {
    await page.getByText("Mes lots").click();
    await expect(page).toHaveURL("/productPage");
    await page.getByText("Modifier l'image").first().click();
    await page.setInputFiles('input[type="file"]', productData.image);
    await page.getByText("Soumettre").click();
    await expect(page).toHaveURL('/productPage');
  });

});
