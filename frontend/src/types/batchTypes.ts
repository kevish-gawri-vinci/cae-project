import { SaleLine } from './basketTypes';

interface Photo {
  url?: string | undefined;
  imageFile?: File | undefined;
}

interface Product {
  id?: number;
  name: string;
  description: string;
  unit: string;
  type: string;
}

// homepage
interface Batch {
  id: number;
  photoUrl: string;
  unitPrice: number;
  availableQuantity: number;
  name: string;
  description: string;
  unit: string;
  type: string;
  version?: number;
}
// producter page
interface ProducerBatch {
  id: number;
  product: Product;
  unitPrice: number;
  stock: number;
  soldQuantity: number;
  reservedQuantity: number;
  status: string;
  photo: Photo;
  availabilityDate: string;
}

interface BatchProposal {
  product: Product;
  photoUrl?: string | undefined;
  photoFile?: File | undefined;
  unitPrice: string;
  availabilityDate: string;
  quantity: string;
}

// Sales types for dashboard page
interface MonthlySale {
  month: number;
  year: number;
  totalSales: number;
  totalNumberOfSales: number;
  receivedQuantity: number;
  soldQuantity: number;
  avgUnitPrice: number;
}

interface ProductSales {
  productName: string;
  productId: number;
  monthlySales: MonthlySale[];
}

type batchestatus = 'all' | 'active' | 'past';

interface EditProductType {
  newProductType: string;
  oldProductType: string;
}

interface BatchContextType {
  createbatch: (batch: BatchProposal) => void;
  fetchProductsByName: (name: string) => Promise<Product[] | []>;
  getMybatches: (filtre: batchestatus) => Promise<ProducerBatch[] | []>;
  getAllImages: (name: string) => Promise<string[] | []>;
  uploadNewImage: (name: number, file: File) => Promise<void>;
  removeFromSale: (
    batchId: number,
    quantity: number,
    version: number | undefined,
  ) => Promise<void>;
  updateImage: (name: number, pictureUrl: string) => void;
  getAllbatches: () => Promise<Batch[] | []>;
  refuseOrAcceptBatch: (
    id: number,
    decision: 'refuse' | 'accept',
    version: number | undefined,
    raison?: string,
  ) => void;
  getProposedBatches: () => Promise<Batch[] | []>;
  getAcceptedBatches: () => Promise<Batch[] | []>;
  deliveredBatch: (id: number, version: number | undefined) => void;
  getSales: (
    productId: number | undefined,
    year: number | undefined,
  ) => Promise<ProductSales | undefined>;
  finalizeSale: (saleLines: SaleLine[]) => Promise<void>;
  getAllProductType: () => Promise<ProductType[] | []>;
  createProductType: (name: string) => Promise<void>;
  editProductType: (editProductType: EditProductType) => Promise<void>;
}

interface ProductType {
  id: string;
  type: string;
}

export type {
  Batch,
  BatchProposal,
  Product,
  Photo,
  BatchContextType,
  batchestatus,
  ProducerBatch,
  ProductSales,
  EditProductType,
  ProductType,
};
