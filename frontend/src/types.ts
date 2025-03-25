interface Drink {
  title: string;
  image: string;
  volume: string;
  price: string;
}

interface UserContextType {
  authenticatedUser: MaybeAuthenticatedUser;
  registerUser: (newUser: User) => Promise<void>;
  loginUser: (user: User, rememberMe: boolean) => Promise<void>;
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
}

type MaybeAuthenticatedUser = AuthenticatedUser | undefined;

export type {
  Drink,
  User,
  AuthenticatedUser,
  MaybeAuthenticatedUser,
  UserContextType,
};
