import { Batch } from './batchTypes';

interface Basket {
  batches: BasketBatch[];
  date: string;
}

interface BasketBatch {
  batch: Batch;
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

interface SaleLine {
  quantity: number;
  batchId: number;
}

interface BasketContextType {
  basket: BasketBatch[];
  addToBasket: (newBatch: Batch, quantity: number) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  updateQuantity: (id: number, quantity: number) => void;
  finalizeBasket: (reservation: Reservation) => Promise<void>;
}

export type {
  Basket,
  Products,
  Reservation,
  BasketBatch,
  BasketContextType,
  SaleLine,
};
