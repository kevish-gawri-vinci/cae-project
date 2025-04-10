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
  reservedQuantity: number;
  status: string;
}

interface batch {


interface BatchProposal {
  product: Product;
  photoUrl?: string | undefined;
  photoFile?: File | undefined;
  unitPrice: string;
  availabilityDate: string;
  quantity: string;
}

type BatcheStatus = 'all' | 'active' | 'past';

interface BatchContextType {
  createBatche: (batche: BatchProposal) => void;
  fetchProductsByName: (name: string) => Promise<Product[] | []>;
  getMyBatches: (filtre: BatcheStatus) => Promise<Batche[] | []>;
  getAllImages: (name: string) => Promise<string[] | []>;
  uploadNewImage: (name: number, file: File) => void;
  updateImage: (name: number, pictureUrl: string) => void;
}
export type {
  Batche,
  BatchProposal,
  Product,
  Photo,
  BatchContextType,
  BatcheStatus,
};
