interface Photo {
  url: string;
}
interface Product {
  id: number;
  name: string;
  description: string;
  unit: string;
  type: string;
}

interface Batch {
  id: number;
  produit: Product;
  unitPrice: number;
  availabilityDate: Date;
  price: number;
  photo: Photo;
  stock: number;
  quantitySolde: number;
  quantityReserved: number;
  status: string;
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
  RetrievalDate: string;
}
export type {
  Photo,
  Product,
  Basket,
  Products,
  Reservation,
  Batch,
  BasketBatch,
};
