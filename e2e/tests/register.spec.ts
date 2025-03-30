import { test, expect } from "@playwright/test";
import { goFromHomePageToRegisterPage, registerWith } from "./helper";

test.describe("Register", () => {
  test.beforeEach(async ({ page }) => {
    goFromHomePageToRegisterPage(page);
  });

  test("TC1.1: should register a new user when valid data", async ({
    page,
  }) => {
    const title = "Madame";
    const lastName = "Dubois";
    const firstName = "Marie";
    const street = "Rue des Acacias";
    const number = "12";
    const zipcode = "6730";
    const city = "Valmont";
    const country = "Belgique";
    const letterbox = "B";
    const phoneNumber = "+32 474 56 89 32";
    const email = "marie.dubois89@valmont.be";
    const password = "Mdp.123!";
    await registerWith(page, title, lastName, firstName, street, letterbox, number, zipcode, city, country, phoneNumber, email, password);
  });

  test("TC2.1: should not register a new user when empty data except title & lastname", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Leroy";
    const firstName = "";
    const street = "";
    const number = "";
    const zipcode = ""; 
    const city = "";
    const letterbox = "";
    const country = "";
    const phoneNumber = "";
    const email = "";
    const password = "";
    
    await page.locator('input[name="title"]').fill(title);
    await page.locator('input[name="lastName"]').fill(lastName);
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="street"]').fill(street);
    await page.locator('input[name="number"]').fill(number);
    await page.locator('input[name="zipCode"]').fill(zipcode);
    await page.locator('input[name="city"]').fill(city);
    await page.locator('input[name="letterbox"]').fill(letterbox);
    await page.locator('input[name="country"]').fill(country);
    await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(500);
    
    expect(page.url()).not.toContain("/login");
    
    await expect(page.locator('form')).toBeVisible();
  });
  
  test("TC2.2: should not register a new user when empty data except firstName & address fields", async ({
    page,
  }) => {
    const title = "";
    const lastName = "";
    const firstName = "Thomas";
    const street = "Chemin des Erables";
    const number = "27b";
    const zipcode = "6820"; 
    const city = "Mont-sur-vesdre";
    const country = "Belgique";
    const phoneNumber = "";
    const email = "";
    const password = "";
    
    await page.locator('input[name="title"]').fill(title);
    await page.locator('input[name="lastName"]').fill(lastName);
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="street"]').fill(street);
    await page.locator('input[name="number"]').fill(number);
    await page.locator('input[name="zipCode"]').fill(zipcode);
    await page.locator('input[name="city"]').fill(city);
    await page.locator('input[name="country"]').fill(country);
    await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(500);
    
    expect(page.url()).not.toContain("/login");
    
    await expect(page.locator('form')).toBeVisible();
  });
  
  test("TC2.3: should register a new user when valid data", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Leroy";
    const firstName = "Thomas";
    const street = "Chemin des Erables";
    const number = "27b";
    const zipcode = "6820"; 
    const city = "Mont-sur-vesdre";
    const letterbox = "B";
    const country = "Belgique";
    const phoneNumber = "+32 478 21 63 98";
    const email = "thomas.leroy@mont-vesdre.be";
    const password = "Mdp.123!";
    await registerWith(page, title, lastName, firstName, street, number, letterbox, zipcode, city, country, phoneNumber, email, password);
  });

  test("TC3.1: should not register a new user when using existing email", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Shepard";
    const firstName = "John";
    const street = "Rue de l'Alliance";
    const number = "7";
    const zipcode = "2186"; 
    const city = "Citadelle";
    const letterbox = "B";
    const country = "Belgique";
    const phoneNumber = "+32 478 21 63 98";
    const email = "john.shepard@citadelle.be";
    const password = "N7.123!";
    
    await registerWith(page, title, lastName, firstName, street, number,letterbox, zipcode, city, country, phoneNumber, email, password);
    
    await page.waitForTimeout(1000);
    
    await goFromHomePageToRegisterPage(page);
    
    await registerWith(page, title, lastName, firstName, street, number,letterbox, zipcode, city, country, phoneNumber, email, password);
    
    await page.waitForTimeout(500);
    expect(page.url()).not.toContain("/login");
  });

  test("TC4.1: should not register when password doesn't meet requirements", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Doe";
    const firstName = "John";
    const street = "Rue Principale";
    const number = "42";
    const zipcode = "1000"; 
    const city = "Bruxelles";
    const country = "Belgique";
    const phoneNumber = "+32 478 00 00 00";
    const email = "john.doe@example.be";
    const password = "password";
    const confirmPassword = "password";
    
    await page.locator('input[name="title"]').fill(title);
    await page.locator('input[name="lastName"]').fill(lastName);
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="street"]').fill(street);
    await page.locator('input[name="number"]').fill(number);
    await page.locator('input[name="zipCode"]').fill(zipcode);
    await page.locator('input[name="city"]').fill(city);
    await page.locator('input[name="country"]').fill(country);
    await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    await page.locator('input[type="password"]').nth(1).fill(confirmPassword);
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(500);
    expect(page.url()).not.toContain("/login");
  });

  test("TC4.2: should show error when passwords don't match", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Doe";
    const firstName = "John";
    const street = "Rue Principale";
    const number = "42";
    const zipcode = "1000"; 
    const city = "Bruxelles";
    const country = "Belgique";
    const phoneNumber = "+32 478 00 00 00";
    const email = "john.doe@example.be";
    const password = "Password1!";
    const confirmPassword = "DifferentPassword1!";
    
    await page.locator('input[name="title"]').fill(title);
    await page.locator('input[name="lastName"]').fill(lastName);
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="street"]').fill(street);
    await page.locator('input[name="number"]').fill(number);
    await page.locator('input[name="zipCode"]').fill(zipcode);
    await page.locator('input[name="city"]').fill(city);
    await page.locator('input[name="country"]').fill(country);
    await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    await page.locator('input[type="password"]').nth(1).fill(confirmPassword);
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(500);
    expect(page.url()).not.toContain("/login");
  });
});