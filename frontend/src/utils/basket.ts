import { Batch } from '../types';

const storeBasket = (basket: Batch[]) => {
    localStorage.setItem('basket', JSON.stringify(basket));
  }
  
  const getBasket = (): Batch[] => {
    const basket = localStorage.getItem('basket');
  
    if (!basket) return [];
  
    return JSON.parse(basket);
  }
  
  const clearBasket = () => {
    localStorage.removeItem('basket');
  }

  export { storeBasket, getBasket, clearBasket };