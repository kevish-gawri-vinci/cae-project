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
}

interface User {
  title?: string,
  lastName?: string;
  firstName?: string;
  adress?: string;
  phoneNumber?: string;
  email: string;
  password: string;
};


interface AuthenticatedUser {
  email: string;
  firstName: string;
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
