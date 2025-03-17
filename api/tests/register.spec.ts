import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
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
    const phoneNumber = "+32 474 56 89 32";
    const email = "marie.dubois89@valmont.be";
    const password = "Mdp.123!";
    await registerWith(page, title,lastName, firstName, street, number, zipcode, city, country,phoneNumber, email, password);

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
    const country = "";
    const phoneNumber = "";
    const email = "";
    const password = "";
    await registerWith(page, title,lastName, firstName, street, number, zipcode, city,country ,phoneNumber, email, password);

  });

  test("TC2.2: should not register a new user when empty data except title & lastname", async ({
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
    await registerWith(page, title,lastName, firstName, street, number, zipcode, city,country ,phoneNumber, email, password);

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
    const country = "Belgique";
    const phoneNumber = "+32 478 21 63 98";
    const email = "thomas.leroy@mont-vesdre.be";
    const password = "Mdp.123!";
    await registerWith(page, title,lastName, firstName, street, number, zipcode, city,country ,phoneNumber, email, password);

  });

  
  test("TC3.1: should not register a new user when valid data expect email", async ({
    page,
  }) => {
    const title = "Monsieur";
    const lastName = "Shepard";
    const firstName = "John";
    const street = "Rue de l'Alliance";
    const number = "7";
    const zipcode = "2186"; 
    const city = "Citadelle";
    const country = "Belgique";
    const phoneNumber = "+32 478 21 63 98";
    const email = "thomas.leroy@mont-vesdre.be";
    const password = "N7.123!";
    await registerWith(page, title,lastName, firstName, street, number, zipcode, city,country ,phoneNumber, email, password);

  });
});