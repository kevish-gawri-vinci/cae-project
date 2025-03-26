
interface UserContextType {
  authenticatedUser: MaybeAuthenticatedUser;
  registerUser: (newUser: User) => Promise<void>;
  loginUser: (user: User, rememberMe: boolean) => Promise<void>;
  clearUser: () => void;
  changePassword: (email: string, currentPassword: string, newPassword: string) => Promise<void>;
}

interface User {
  title?: string;
  lastName?: string;
  firstName?: string;
  address?: string;
  phoneNumber?: string;
  email: string;
  password: string;
}

interface AuthenticatedUser {
  email: string;
  firstName: string;
  lastName?: string;
  address?: string;
  phoneNumber?: string;
  token: string;

}

interface Photo {
  url: string;
}


type MaybeAuthenticatedUser = AuthenticatedUser | undefined;

interface Product {
  id: number;
  name: string;
  description: string;
  unite: string;
  type: string;
}

interface BasketContextType {
  basket: Basket;
  addToBasket: (batch: Batch) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  verifyDate: (basket: Basket) => boolean;
  updateQuandtityReserved: (id: number, quantity: number) => void;
}

interface Basket{
  batchs: Batch[];
  date: Date;
}

interface Products {
  id: number;
  quantity: number;
}


interface fetchBasket {
  products: Products[];
  RetrievalDate: Date;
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


export type {
  User,
  AuthenticatedUser,
  MaybeAuthenticatedUser,
  UserContextType,
  Product,
  Photo,
  BasketContextType,
  Batch, Basket,
  Products,
  fetchBasket

};


