interface Photo {
  url?: string | undefined;
  imageFile?: File | undefined;
}
interface Product {
  name: string;
  description: string;
  unit: string;
  type: string;
}

interface Batch {
  id: number;
  product: Product;
  unitPrice: number;
  availabilityDate: string;
  photo: Photo;
  stock: number;
  soldQuantity: number;
  reserverdQuantity: number;
  status: string;
}

interface Basket {
  batchs: BasketBatch[];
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

interface BasketContextType {
  basket: BasketBatch[];
  addToBasket: (newBatch: Batch) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  updateQuantity: (id: number, quantity: number) => void;
}

export type {
  Photo,
  Product,
  Basket,
  Products,
  Reservation,
  Batch,
  BasketBatch,
  BasketContextType,
};
