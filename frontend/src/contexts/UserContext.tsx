import {
  createContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import { MaybeAuthenticatedUser, UserContextType } from '../types/types';
import { useNavigate } from 'react-router-dom';
import {
  fetchUserProfile,
  refreshToken,
  registerUser,
  loginUser,
  changePassword,
  clearUser,
} from '../models/userServices';

const defaultUserContext: UserContextType = {
  authenticatedUser: undefined,
  registerUser: async () => {},
  loginUser: async () => Promise.reject(new Error('Implementation error')),
  clearUser: () => {},
  changePassword: async () => {},
};

const UserContext = createContext<UserContextType>(defaultUserContext);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [authenticatedUser, setAuthenticatedUser] =
    useState<MaybeAuthenticatedUser>(undefined);
  const navigate = useNavigate();

  const fetchUserProfileCallback = useCallback(
    (token: string) =>
      fetchUserProfile(token, setAuthenticatedUser, () =>
        clearUser(setAuthenticatedUser),
      ),
    [],
  );

  useEffect(() => {
    refreshToken(
      setAuthenticatedUser,
      () => clearUser(setAuthenticatedUser),
      fetchUserProfileCallback,
      navigate,
    );
  }, [navigate, fetchUserProfileCallback]);

  const myContext: UserContextType = {
    authenticatedUser,
    registerUser: (newUser) => registerUser(newUser),
    loginUser: (user, rememberMe) =>
      loginUser(user, rememberMe, setAuthenticatedUser),
    clearUser: () => clearUser(setAuthenticatedUser),
    changePassword: (email, currentPassword, newPassword) =>
      changePassword(email, currentPassword, newPassword, authenticatedUser),
  };

  return (
    <UserContext.Provider value={myContext}>{children}</UserContext.Provider>
  );
};

export { UserContext, UserContextProvider };
