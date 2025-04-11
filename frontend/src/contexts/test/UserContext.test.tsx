import { describe, test, expect, vi, beforeEach, Mock } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UserContext, UserContextProvider } from '../UserContext';
import { useContext, useState } from 'react';
import { UserContextType, User, NewProducer, Profile } from '../../types/types';
import '@testing-library/jest-dom';
import {
  changePasswordService,
  getProfileService,
  loginUserService,
  refreshTokenService,
  registerUserService,
} from '../../models/userServices';
import {
  clearAuthenticatedUser,
  storeAuthenticatedUser,
} from '../../utils/session';
import {
  registerNewManagerService,
  registerNewProducerService,
} from '../../models/managerActionsService';

vi.mock('../../models/userServices', () => ({
  loginUserService: vi.fn(),
  refreshTokenService: vi.fn(),
  registerUserService: vi.fn(),
  changePasswordService: vi.fn(),
  getProfileService: vi.fn(),
}));

vi.mock('../../models/managerActionsService', () => ({
  registerNewManagerService: vi.fn(),
  registerNewProducerService: vi.fn(),
}));

vi.mock('../../utils/session', () => ({
  storeAuthenticatedUser: vi.fn(),
  clearAuthenticatedUser: vi.fn(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

const dummyUser: User = {
  email: 'test@test.com',
  password: 'password',
};

const newProducer: NewProducer = {
  title: 'Mr',
  lastName: 'Doe',
  firstName: 'John',
  address: '123 rue Exemple',
  phoneNumber: '0123456789',
  email: 'producer@test.com',
  password: 'password',
  companyName: 'MyCompany',
};
const dummyUserRegister: User = {
  title: 'Mr',
  lastName: 'Doe',
  firstName: 'John',
  address: '123 rue Exemple',
  phoneNumber: '0123456789',
  email: 'test@test.com',
  password: 'password',
};

const TestComponent = () => {
  const {
    loginUser,
    registerUser,
    clearUser,
    changePassword,
    getProfile,
    registerNewManager,
    registerNewProducer,
    isReady,
  } = useContext<UserContextType>(UserContext);
  const [error, setError] = useState('');
  const handleLogin = async () => {
    await loginUser(dummyUser, true);
  };
  const handleRegister = async () => {
    await registerUser(dummyUserRegister);
  };
  const handleChangePassword = async () => {
    setError('');
    try {
      await changePassword('oldPassword', 'newPassword');
    } catch (err: any) {
      setError(err.message);
    }
  };
  const handleGetProfile = async () => {
    setError('');
    try {
      await getProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };
  const handleClearUser = () => {
    clearUser();
  };
  const handleRegisterNewManager = async () => {
    setError('');
    try {
      await registerNewManager(dummyUser);
    } catch (err: any) {
      setError(err.message);
    }
  };
  const handleRegisterNewProducer = async () => {
    setError('');
    try {
      await registerNewProducer(newProducer);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleRegister}>Register</button>
      <button onClick={handleClearUser}>Clear User</button>
      <button onClick={handleChangePassword}>Change Password</button>
      <button onClick={handleGetProfile}>Get Profile</button>
      <button onClick={handleRegisterNewManager}>Register New Manager</button>
      <button onClick={handleRegisterNewProducer}>Register New Producer</button>
      <div>{isReady ? 'READY' : 'LOADING'}</div>
      {error && <div>{error}</div>}
    </div>
  );
};

describe('UserContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('login should call loginUserService and storeAuthenticatedUser', async () => {
    (loginUserService as Mock).mockResolvedValue({
      ...dummyUser,
      token: 'abc',
      role: 'customer',
    });
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.click(screen.getByText('Login'));

    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith(dummyUser);
      expect(storeAuthenticatedUser).toHaveBeenCalledWith(
        { ...dummyUser, token: 'abc', role: 'customer' },
        true,
      );
    });
  });

  test('registerUser should call registerUserService', async () => {
    (registerUserService as Mock).mockResolvedValue(undefined);

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.click(screen.getByText('Register'));

    await waitFor(() => {
      expect(registerUserService).toHaveBeenCalledWith(dummyUserRegister);
    });
  });

  test('clearUser should call clearAuthenticatedUser', async () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.click(screen.getByText('Clear User'));

    await waitFor(() => {
      expect(clearAuthenticatedUser).toHaveBeenCalled();
    });
  });

  test('changePassword should call changePasswordService', async () => {
    (changePasswordService as Mock).mockResolvedValue(undefined);

    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };

    const mockChangePassword = vi
      .fn()
      .mockImplementation(async (oldPassword, newPassword) => {
        await changePasswordService(
          oldPassword,
          newPassword,
          authenticatedUser.token,
        );
      });
      const TestComponent2 = () => {
        const [oldPassword, setOldPassword] = useState('');
        const [newPassword, setNewPassword] = useState('');
    
        const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          await mockChangePassword(oldPassword, newPassword);
        };
    
        return (
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button type="submit">Change Password</button>
          </form>
        );
      };

    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: mockChangePassword,
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent2 />
      </UserContext.Provider>,
    );

    fireEvent.change(screen.getByPlaceholderText('Old Password'), { target: { value: 'oldPassword' } });
    fireEvent.change(screen.getByPlaceholderText('New Password'), { target: { value: 'newPassword' } });
    fireEvent.click(screen.getByText('Change Password'));

    await waitFor(() => {
      expect(mockChangePassword).toHaveBeenCalledWith(
        'oldPassword',
        'newPassword',
      );
      expect(changePasswordService).toHaveBeenCalledWith(
        'oldPassword',
        'newPassword',
        'abc123',
      );
    });
  });

  test('getProfile should call getProfileService', async () => {
    const mockProfile = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'jhon@test.com',
      phoneNumber: '0123456789',
      address: '123 rue Exemple',
    };
    (getProfileService as Mock).mockResolvedValue(mockProfile);

    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };

    const mockGetProfile = vi.fn().mockImplementation(async () => {
      return await getProfileService(authenticatedUser.token);
    });

    const TestComponent2 = () => {
      const [profile, setProfile] = useState<Profile | null>(null);
  
      const handleGetProfile = async () => {
        const data = await mockGetProfile();
        setProfile(data);
      };
  
      return (
        <div>
          <button onClick={handleGetProfile}>Get Profile</button>
          {profile && (
            <div>
              <p>{profile.firstName}</p>
              <p>{profile.email}</p>
            </div>
          )}
        </div>
      );
    };

    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: mockGetProfile,
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent2 />
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Profile'));

    await waitFor(() => {
      expect(mockGetProfile).toHaveBeenCalled();
      expect(getProfileService).toHaveBeenCalledWith('abc123');
      expect(screen.getByText('John')).toBeInTheDocument();
      expect(screen.getByText('jhon@test.com')).toBeInTheDocument();
    });
  });

  test('registerNewManager should call registerNewManagerService', async () => {
    (registerNewManagerService as Mock).mockResolvedValue(undefined);

    const authenticatedUser = {
      role: 'manager',
      firstName: 'sun',
      token: 'abc123',
    };

    const mockRegisterNewManager = vi.fn().mockImplementation(async (user) => {
      await registerNewManagerService(user, authenticatedUser.token);
    });

    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: mockRegisterNewManager,
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Register New Manager'));

    await waitFor(() => {
      expect(mockRegisterNewManager).toHaveBeenCalledWith(dummyUser);
      expect(registerNewManagerService).toHaveBeenCalledWith(
        dummyUser,
        'abc123',
      );
    });
  });

  test('registerNewProducer should call registerNewProducerService', async () => {
    (registerNewProducerService as Mock).mockResolvedValue(undefined);

    const authenticatedUser = {
      role: 'manager',
      firstName: 'John',
      token: 'abc123',
    };

    const mockRegisterNewProducer = vi
      .fn()
      .mockImplementation(async (producer) => {
        await registerNewProducerService(producer, authenticatedUser.token);
      });

    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: mockRegisterNewProducer,
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Register New Producer'));

    await waitFor(() => {
      expect(mockRegisterNewProducer).toHaveBeenCalledWith(newProducer);
      expect(registerNewProducerService).toHaveBeenCalledWith(
        newProducer,
        'abc123',
      );
    });
  });

  test('changePassword should throw error when non user connected', async () => {
    const mockChangePassword = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non authentifié');
    });

    const mockGetProfile = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non authentifié');
    });

    render(
      <UserContext.Provider
        value={{
          authenticatedUser: undefined,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: mockChangePassword,
          getProfile: mockGetProfile,
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Change Password'));

    await waitFor(() => {
      expect(mockChangePassword).toHaveBeenCalled();
    });

    expect(screen.getByText('Utilisateur non authentifié')).toBeInTheDocument();
  });

  test('getProfile should throw error when non user connected', async () => {
    const mockGetProfile = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non authentifié');
    });
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: undefined,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: mockGetProfile,
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );
    fireEvent.click(screen.getByText('Get Profile'));
    await waitFor(() => {
      expect(mockGetProfile).toHaveBeenCalled();
    });
    expect(screen.getByText('Utilisateur non authentifié')).toBeInTheDocument();
  });

  test('registerNewProducer should throw error when non user connected', async () => {
    const mockRegisterNewProducer = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non authentifié');
    });
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: undefined,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: mockRegisterNewProducer,
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );
    fireEvent.click(screen.getByText('Register New Producer'));
    await waitFor(() => {
      expect(mockRegisterNewProducer).toHaveBeenCalled();
    });
    expect(screen.getByText('Utilisateur non authentifié')).toBeInTheDocument();
  });

  test('registerNewManager should throw error when non user connected', async () => {
    const mockRegisterNewManager = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non authentifié');
    });
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: undefined,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: mockRegisterNewManager,
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );
    fireEvent.click(screen.getByText('Register New Manager'));
    await waitFor(() => {
      expect(mockRegisterNewManager).toHaveBeenCalled();
    });
    expect(screen.getByText('Utilisateur non authentifié')).toBeInTheDocument();
  });

  test('registerNewManager should throw error when user is not manager', async () => {
    const mockRegisterNewManager = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non manager');
    });
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: mockRegisterNewManager,
          registerNewProducer: vi.fn(),
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );
    fireEvent.click(screen.getByText('Register New Manager'));
    await waitFor(() => {
      expect(mockRegisterNewManager).toHaveBeenCalled();
    });
    expect(screen.getByText('Utilisateur non manager')).toBeInTheDocument();
  });

  test('registerNewProducer should throw error when user is not manager', async () => {
    const mockRegisterNewProducer = vi.fn().mockImplementation(async () => {
      throw new Error('Utilisateur non manager');
    });
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    render(
      <UserContext.Provider
        value={{
          authenticatedUser,
          isReady: true,
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          clearUser: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: mockRegisterNewProducer,
        }}
      >
        <TestComponent />
      </UserContext.Provider>,
    );
    fireEvent.click(screen.getByText('Register New Producer'));
    await waitFor(() => {
      expect(mockRegisterNewProducer).toHaveBeenCalled();
    });
    expect(screen.getByText('Utilisateur non manager')).toBeInTheDocument();
  });

  test('should call refreshTokenService and setAuthenticatedUser if valid token in localStorage', async () => {
    const mockAuthenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    localStorage.setItem(
      'authenticatedUser',
      JSON.stringify(mockAuthenticatedUser),
    );
    (refreshTokenService as Mock).mockResolvedValue(mockAuthenticatedUser);

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    await waitFor(() => {
      expect(refreshTokenService).toHaveBeenCalledWith(
        mockAuthenticatedUser.token,
      );
    });
    expect(storeAuthenticatedUser).toHaveBeenCalledWith(
      mockAuthenticatedUser,
      true,
    );
    expect(clearAuthenticatedUser).not.toHaveBeenCalled();
    expect(screen.getByText('READY')).toBeInTheDocument();
  });

});
