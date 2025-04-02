import { createContext, useState, ReactNode, useEffect } from 'react';
import { MaybeAuthenticatedUser, UserContextType } from '../types/types';
import { useNavigate } from 'react-router-dom';
import {
  refreshToken,
  registerUser,
  loginUser,
  clearUser,
} from '../models/userServices';

const defaultUserContext: UserContextType = {
  authenticatedUser: undefined,
  registerUser: async () => {},
  loginUser: async () => Promise.reject(new Error('Implementation error')),
  clearUser: () => {},
};

const UserContext = createContext<UserContextType>(defaultUserContext);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [authenticatedUser, setAuthenticatedUser] =
    useState<MaybeAuthenticatedUser>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('authenticatedUser');
    if (!storedUser) {
      console.log('UserContextProvider::no user found in localStorage');
      const storedUserSession = sessionStorage.getItem('authenticatedUser');
      if (!storedUserSession) {
        console.log('UserContextProvider::no user found in sessionStorage');
        return;
      }
      setAuthenticatedUser(JSON.parse(storedUserSession));
      return;
    }

    refreshToken(
      setAuthenticatedUser,
      () => clearUser(setAuthenticatedUser),
      navigate,
    );
  }, [navigate, setAuthenticatedUser]);

  const myContext: UserContextType = {
    authenticatedUser,
    registerUser: (newUser) => registerUser(newUser),
    loginUser: (user, rememberMe) =>
      loginUser(user, rememberMe, setAuthenticatedUser),
    clearUser: () => clearUser(setAuthenticatedUser),
  };

  return (
    <UserContext.Provider value={myContext}>{children}</UserContext.Provider>
  );
};

export { UserContext, UserContextProvider };
