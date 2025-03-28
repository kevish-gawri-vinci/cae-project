interface Photo {
  url: string;
}
interface Product {
  id: number;
  name: string;
  description: string;
  unite: string;
  type: string;
}

interface Batch {
  id: number;
  produit: Product;
  unitPrice: number;
  disponibilityDate: Date;
  price: number;
  photo: Photo;
  stock: number;
  quantitySolde: number;
  quantityReserved: number;
}

interface Basket {
  batchs: BasketBatch[];
  date: Date;
}

interface BasketBatch {
  batch: Batch;
  quantity: number;
}

interface Products {
  id: number;
  quantity: number;
}

interface Reservation {
  products: Products[];
  RetrievalDate: Date;
}

interface BasketContextType {
  basket: Basket | null;
  addToBasket: (batch: Batch) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  verifyDate: (basket: Basket) => boolean;
  updateQuantity: (id: number, quantity: number) => void;
}
export type {
  Photo,
  Product,
  BasketContextType,
  Basket,
  Products,
  Reservation,
  Batch,
  BasketBatch,
};
