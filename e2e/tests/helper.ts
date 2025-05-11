import { Locator, Page, errors, expect, test } from "@playwright/test";

const goFromHomePageToRegisterPage = async (page: Page) => {
  await page.goto("/");
  await page.getByText("s'inscrire").click();
  await expect(page).toHaveURL("/register");
};

const goFromHomePageToLoginPage = async (page: Page) => {
  await page.goto("/");
  await page.getByText("se connecter").click();
  await expect(page).toHaveURL("/login");
}

const registerWith = async (page: Page, title: string,lastName: string, firstName: string, street: string, number: string, zipcode: string,letterbox: string, city: string, country: string,phoneNumber: string, email: string, password: string) => {
  if(title !== "") {
    errors.TimeoutError;
  }
  await page.click('[data-testid="title"]');
  await page.click('.MuiMenuItem-root:has-text("Monsieur")');
  if(lastName !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="lastName"]').fill(lastName);
  if(firstName !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="firstName"]').fill(firstName);
  if(street !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="street"]').fill(street);
  if(number !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="number"]').fill(number);
  if(zipcode !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="zipCode"]').fill(zipcode);
  if(city !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="city"]').fill(city);
  if(country !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="letterbox"]').fill(letterbox);
  if(letterbox !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="country"]').fill(country);
  if(phoneNumber !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="phoneNumber"]').fill(phoneNumber);
  if(email !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="email"]').fill(email);
  if(password !== "") {
    errors.TimeoutError;
  }
  await page.locator('input[name="password"]').fill(password);

  await page.locator('input[name="passwordConfirmation"]').fill(password);
  await page.getByRole("button", { name: "Créer le compte" }).click();
};

const loginWith = async (page: Page, email: string, password: string) => {
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "S'authentifier" }).click();
}

const openPasswordForm = async (page: Page) => {
  await page.getByRole("button", { name: "Modifier le mot de passe" }).click();
  await expect(page.getByTestId("current-password")).toBeVisible();
};

const changePassword = async (page: Page, currentPassword: string, newPassword: string, confirmPassword: string) => {
  await page.fill('[data-testid="current-password"] input', currentPassword);
  await page.fill('[data-testid="new-password"] input', newPassword);
  await page.fill('[data-testid="confirm-password"] input', confirmPassword);
  await page.getByRole("button", { name: "Confirmer le changement" }).click();
};


const goToProfilePage = async (page: Page) => {
  await page.getByTestId('profile-menu-button').click();
  await page.getByTestId('go-to-profile').click();
  await expect(page).toHaveURL("/profile"); 
};

const goToMyReservationPage = async (page: Page) => {
  await page.getByTestId('profile-menu-button').click();
  await page.getByText("Mes réservations").click();
  await expect(page).toHaveURL("/reservation/customer"); 
};


const goToResgiterManagerPage = async (page: Page) => {
  await page.getByTestId('add-button').click();
  await page.getByText('Nouveau gestionnaire').click();
  await expect(page).toHaveURL("/register/manager"); 
}

const goToRegisterProducerPage = async (page: Page) => {
  await page.getByTestId('add-button').click();
  await page.getByText('Nouveau producteur').click();
  await expect(page).toHaveURL("/register/producer");
}

const disconnect = async (page: Page) => {
  await page.getByTestId('profile-menu-button').click();
  await page.getByTestId('disconnect').click();
  await expect(page).toHaveURL("/"); 
}

const goToAddBatchPage = async (page: Page) => {
  await page.getByTestId('add-batch').click();
  await expect(page).toHaveURL("/addBatch");
};

const selectImageFromGallery = async (page: Page, searchQuery: string, isSearchDisabled?: boolean) => {
  await page.getByText("Choisir une photo existante").click();
  if (!isSearchDisabled) {
    await page.locator('[data-testid="gallery-search"] input').fill(searchQuery);
  }
  await page.locator('[data-testid="gallery-search-button"]').click();
  const firstPhoto: Locator = page.locator('[data-testid="photo-thumbnail"]').first();
  await firstPhoto.waitFor({ state: 'visible' });
  await firstPhoto.click();

  await page.locator('[data-testid="confirm-photo"]').click();
};

const Changebatchpicture = async (page: Page, searchQuery: string) => {
  await page.getByText("Modifier l'image").first().click();
  await selectImageFromGallery(page, searchQuery, true);
  await page.getByText("Soumettre").click();
};


export { selectImageFromGallery, goToMyReservationPage, Changebatchpicture, registerWith,goToAddBatchPage,goToResgiterManagerPage, disconnect, goToRegisterProducerPage, goFromHomePageToRegisterPage, goToProfilePage, goFromHomePageToLoginPage, loginWith, openPasswordForm, changePassword };