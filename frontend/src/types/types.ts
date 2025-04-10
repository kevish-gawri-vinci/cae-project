interface UserContextType {
  authenticatedUser: MaybeAuthenticatedUser;
  registerUser: (newUser: User) => Promise<void>;
  loginUser: (user: User, rememberMe: boolean) => Promise<AuthenticatedUser>;
  clearUser: () => void;
  changePassword: (
    currentPassword: string,
    newPassword: string,
  ) => Promise<void>;
  getProfile: () => Promise<Profile>;
  isReady: boolean;
  registerNewManager: (newUser: User) => Promise<void>;
  registerNewProducer: (newUser: NewProducer) => Promise<void>;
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
  firstName: string;
  token: string;
  role: string;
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

interface Profile {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
}

type MaybeAuthenticatedUser = AuthenticatedUser | undefined;

export type {
  User,
  AuthenticatedUser,
  MaybeAuthenticatedUser,
  UserContextType,
  NewProducer,
  Profile,
};
