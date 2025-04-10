import { createContext, useState, ReactNode, useEffect } from 'react';
import {
  MaybeAuthenticatedUser,
  UserContextType,
  User,
  AuthenticatedUser,
  Profile,
  NewProducer,
} from '../types/types';
import { useNavigate } from 'react-router-dom';
import {
  refreshTokenService,
  registerUserService,
  loginUserService,
  changePasswordService,
  getProfileService,
} from '../models/userServices';
import {
  storeAuthenticatedUser,
  clearAuthenticatedUser,
} from '../utils/session';
import {
  registerNewManagerService,
  registerNewProducerService,
} from '../models/managerActionsService';

const defaultUserContext: UserContextType = {
  authenticatedUser: undefined,
  registerUser: async () => {},
  loginUser: async () => Promise.reject(new Error('Implementation error')),
  clearUser: () => {},
  changePassword: async () => {},
  getProfile: async () => Promise.reject(new Error('Implementation error')),
  isReady: false,
  registerNewManager: async () => {},
  registerNewProducer: async () => {},
};

const UserContext = createContext<UserContextType>(defaultUserContext);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [authenticatedUser, setAuthenticatedUser] =
    useState<MaybeAuthenticatedUser>(undefined);
  const [isReady, setIsReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('authenticatedUser');
    if (!storedUser) {
      console.log('UserContextProvider::no user found in localStorage');
      const storedUserSession = sessionStorage.getItem('authenticatedUser');
      if (!storedUserSession) {
        console.log('UserContextProvider::no user found in sessionStorage');
        setIsReady(true);
        return;
      }
      setAuthenticatedUser(JSON.parse(storedUserSession));
      setIsReady(true);
      return;
    }
    const parseUser = JSON.parse(storedUser);
    refreshTokenService(parseUser.token)
      .then((user) => {
        setAuthenticatedUser(user);
        storeAuthenticatedUser(user, true);
        setIsReady(true);
      })
      .catch((err) => {
        console.error('refreshToken::error:', err);
        clearAuthenticatedUser();
        setAuthenticatedUser(undefined);
        navigate('/login');
        setIsReady(true);
      });
  }, [navigate, setAuthenticatedUser]);

  const registerUser = async (newUser: User): Promise<void> => {
    await registerUserService(newUser);
    navigate('/login');
  };

  const loginUser = async (
    user: User,
    rememberMe: boolean,
  ): Promise<AuthenticatedUser> => {
    try {
      const authenticatedUser = await loginUserService(user);
      if (!authenticatedUser) {
        throw new Error('Utilisateur non trouvé');
      }
      setAuthenticatedUser(authenticatedUser);
      storeAuthenticatedUser(authenticatedUser, rememberMe);
      localStorage.removeItem('basket');
      navigate('/');
      return authenticatedUser;
    } catch (err) {
      console.error('loginUser::error:', err);
      throw err;
    }
  };

  const changePassword = async (
    currentPassword: string,
    newPassword: string,
  ) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    await changePasswordService(
      currentPassword,
      newPassword,
      authenticatedUser.token,
    );
  };

  const getProfile = async (): Promise<Profile> => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    const profile = await getProfileService(authenticatedUser.token);
    return profile;
  };

  const clearUser = () => {
    clearAuthenticatedUser();
    setAuthenticatedUser(undefined);
  };

  const registerNewManager = async (newUser: User) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser?.role != 'manager')
      throw new Error('Utilisateur non manager');
    await registerNewManagerService(newUser, authenticatedUser.token);
  };

  const registerNewProducer = async (newUser: NewProducer) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser?.role != 'manager')
      throw new Error('Utilisateur non manager');
    await registerNewProducerService(newUser, authenticatedUser.token);
  };

  const myContext: UserContextType = {
    authenticatedUser,
    isReady,
    registerUser,
    loginUser,
    changePassword,
    getProfile,
    clearUser,
    registerNewManager,
    registerNewProducer,
  };

  return (
    <UserContext.Provider value={myContext}>{children}</UserContext.Provider>
  );
};

export { UserContext, UserContextProvider };
