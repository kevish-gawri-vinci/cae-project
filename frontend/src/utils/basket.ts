import { BasketBatch } from '../types/basketTypes';

const storeBasket = (basket: BasketBatch[]) => {
  sessionStorage.setItem('basket', JSON.stringify(basket));
};

const getBasket = (): BasketBatch[] => {
  const basket = sessionStorage.getItem('basket');
  console.log('GETBASKET ', basket);

  if (!basket) return [];

  try {
    return JSON.parse(basket);
  } catch (error) {
    console.error('Erreur de parsing du panier :', error);
    return []; // Retourne un tableau vide en cas d'erreur de parsing
  }
};

const clearBasket = () => {
  sessionStorage.removeItem('basket');
};

export { storeBasket, getBasket, clearBasket };
