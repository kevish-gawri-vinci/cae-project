import { Batche } from './batcheTypes';

interface Basket {
  batches: BasketBatch[];
  date: string;
}

interface BasketBatch {
  batche: Batche;
  quantity: number;
}

interface Products {
  id: string;
  quantity: string;
}

interface Reservation {
  products: Products[];
  retrievalDate: string;
}

interface BasketContextType {
  basket: BasketBatch[];
  addToBasket: (newBatch: Batche, quantity: number) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  updateQuantity: (id: number, quantity: number) => void;
  finalizeBasket: (reservation: Reservation) => Promise<void>;
}

export type { Basket, Products, Reservation, BasketBatch, BasketContextType };
