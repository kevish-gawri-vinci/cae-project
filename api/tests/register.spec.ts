import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { goFromHomaPageToRegisterPage, registerWith } from "./helper";

test.describe("Register", () => {
    test.beforeEach(async ({ page }) => {
      goFromHomaPageToRegisterPage(page);
    });

  test("TC1.1: should register a new user when valid firstname,lastname,adress,gsmnum,email and pasword", async ({
    page,
  }) => {
    const lastname = faker.person.lastName();
    const firstname = faker.person.firstName();
    const adress = faker.location.streetAddress();
    const gsmnum = faker.phone.number();
    const email = faker.internet.email();
    const password = faker.internet.password();
    await registerWith(page, lastname, firstname, adress, gsmnum, email, password);

    await expect(page.getByText(`Hello dear ${firstname}`)).toBeVisible();
  });

  test("TC2.1:should not register a new user when existing email", async ({
    page,
  })  => {
    const lastname = faker.person.lastName();
    const firstname = faker.person.firstName();
    const adress = faker.location.streetAddress();
    const gsmnum = faker.phone.number();
    const email = faker.internet.email();
    const password = faker.internet.password();
    await registerWith(page, lastname, firstname, adress, gsmnum, email, password);

    await expect(page.getByText(`Hello dear ${firstname}`)).toBeVisible();

    await page.getByText("se déconnecter").click();

    goFromHomaPageToRegisterPage(page);

    await registerWith(page, lastname, firstname, adress, gsmnum, email, password);

  // Check in the console for the error message
  const message = await page.waitForEvent(
    "console",
    (msg) => msg.type() === "error"
  );

  // Check for specific error message
  expect(message.text()).toContain("409");
});


});