interface UserContextType {
  authenticatedUser: MaybeAuthenticatedUser;
  registerUser: (newUser: User) => Promise<void>;
  loginUser: (user: User, rememberMe: boolean) => Promise<AuthenticatedUser>;
  clearUser: () => void;
  changePassword: (
    email: string,
    currentPassword: string,
    newPassword: string,
  ) => Promise<void>;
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
  role?: string;
}

interface Photo {
  url: string;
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
  disponibilityDate: Date;
  price: number;
  photo: Photo;
  stock: number;
  quantitySold?: number;
  quantityReserved?: number;
  status: string;
}

interface BatchProposal {
  product: Product;
  photoUrl?: string | undefined;
  photoFile?: File | undefined;
  unitPrice: string;
  availabilityDate: string;
  quantity: string;
}

interface NewProducer {
  title?: string;
  lastName?: string;
  firstName?: string;
  address?: string;
  phoneNumber?: string;
  email: string;
  password: string;
  companyName: string;
}

type MaybeAuthenticatedUser = AuthenticatedUser | undefined;

export type {
  User,
  AuthenticatedUser,
  MaybeAuthenticatedUser,
  UserContextType,
  Photo,
  Product,
  Batch,
  BatchProposal,
  NewProducer,
};
