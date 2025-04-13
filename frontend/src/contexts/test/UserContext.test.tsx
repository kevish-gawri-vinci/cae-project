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

const dummyAuthenticatedUserCustomer = {
  firstName: 'John',
  token: 'token123',
  role: 'customer',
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
  const [loginInput, setLoginInput] = useState<User>({
    email: '',
    password: '',
  });
  const [registerInput, setRegisterInput] = useState<User>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    address: '',
    phoneNumber: '',
  });
  const [managerInput, setManagerInput] = useState<User>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    address: '',
    phoneNumber: '',
  });
  const [producerInput, setProducerInput] = useState<NewProducer>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    address: '',
    phoneNumber: '',
    companyName: '',
  });
  const [passwordChange, setPasswordChange] = useState({
    oldPassword: '',
    newPassword: '',
  });
  const [profile, setProfile] = useState<Profile | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await loginUser(loginInput, true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await registerUser(registerInput);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await changePassword(
        passwordChange.oldPassword,
        passwordChange.newPassword,
      );
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };
  const handleGetProfile = async () => {
    setError('');
    try {
      const profileData = await getProfile();
      setProfile(profileData);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };
  const handleClearUser = () => {
    clearUser();
  };
  const handleRegisterNewManager = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await registerNewManager(managerInput);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };
  const handleRegisterNewProducer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await registerNewProducer(producerInput);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
    }
  };

  return (
    <div>
      <div>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="login Email"
            value={loginInput.email}
            onChange={(e) =>
              setLoginInput({ ...loginInput, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="login Password"
            value={loginInput.password}
            onChange={(e) =>
              setLoginInput({ ...loginInput, password: e.target.value })
            }
          />
          <button type="submit">Login</button>
        </form>

        <form onSubmit={handleRegister}>
          <h3>Register</h3>
          <input
            placeholder="First Name"
            value={registerInput.firstName}
            onChange={(e) =>
              setRegisterInput({ ...registerInput, firstName: e.target.value })
            }
          />
          <input
            placeholder="Last Name"
            value={registerInput.lastName}
            onChange={(e) =>
              setRegisterInput({ ...registerInput, lastName: e.target.value })
            }
          />
          <input
            placeholder="Email"
            value={registerInput.email}
            onChange={(e) =>
              setRegisterInput({ ...registerInput, email: e.target.value })
            }
          />
          <input
            placeholder="Password"
            type="password"
            value={registerInput.password}
            onChange={(e) =>
              setRegisterInput({ ...registerInput, password: e.target.value })
            }
          />
          <input
            placeholder="Address"
            value={registerInput.address}
            onChange={(e) =>
              setRegisterInput({ ...registerInput, address: e.target.value })
            }
          />
          <input
            placeholder="Phone Number"
            value={registerInput.phoneNumber}
            onChange={(e) =>
              setRegisterInput({
                ...registerInput,
                phoneNumber: e.target.value,
              })
            }
          />
          <button type="submit">Register User</button>
        </form>

        <button onClick={handleClearUser}>Clear User</button>

        <form onSubmit={handleChangePassword}>
          <h3>Change Password</h3>
          <input
            placeholder="Old Password"
            type="password"
            value={passwordChange.oldPassword}
            onChange={(e) =>
              setPasswordChange({
                ...passwordChange,
                oldPassword: e.target.value,
              })
            }
          />
          <input
            placeholder="New Password"
            type="password"
            value={passwordChange.newPassword}
            onChange={(e) =>
              setPasswordChange({
                ...passwordChange,
                newPassword: e.target.value,
              })
            }
          />
          <button type="submit">Change Password</button>
        </form>

        <div>
          <h3>Get Profile</h3>
          <button onClick={handleGetProfile}>Fetch Profile</button>
          {profile && (
            <div>
              <p>{profile.firstName}</p>
              <p>{profile.lastName}</p>
              <p>{profile.email}</p>
              <p>{profile.phoneNumber}</p>
              <p>{profile.address}</p>
            </div>
          )}
        </div>

        <form onSubmit={handleRegisterNewManager}>
          <h3>Register New Manager</h3>
          <input
            placeholder="manager First Name"
            value={managerInput.firstName}
            onChange={(e) =>
              setManagerInput({ ...managerInput, firstName: e.target.value })
            }
          />
          <input
            placeholder="manager Last Name"
            value={managerInput.lastName}
            onChange={(e) =>
              setManagerInput({ ...managerInput, lastName: e.target.value })
            }
          />
          <input
            placeholder="manager Email"
            value={managerInput.email}
            onChange={(e) =>
              setManagerInput({ ...managerInput, email: e.target.value })
            }
          />
          <input
            placeholder="manager Password"
            type="password"
            value={managerInput.password}
            onChange={(e) =>
              setManagerInput({ ...managerInput, password: e.target.value })
            }
          />
          <input
            placeholder="manager Address"
            value={managerInput.address}
            onChange={(e) =>
              setManagerInput({ ...managerInput, address: e.target.value })
            }
          />
          <input
            placeholder="manager Phone Number"
            value={managerInput.phoneNumber}
            onChange={(e) =>
              setManagerInput({ ...managerInput, phoneNumber: e.target.value })
            }
          />
          <button type="submit">Register New Manager</button>
        </form>

        <form onSubmit={handleRegisterNewProducer}>
          <h3>Register New Producer</h3>
          <input
            placeholder="producer First Name"
            value={producerInput.firstName}
            onChange={(e) =>
              setProducerInput({ ...producerInput, firstName: e.target.value })
            }
          />
          <input
            placeholder="producer Last Name"
            value={producerInput.lastName}
            onChange={(e) =>
              setProducerInput({ ...producerInput, lastName: e.target.value })
            }
          />
          <input
            placeholder="producer Email"
            value={producerInput.email}
            onChange={(e) =>
              setProducerInput({ ...producerInput, email: e.target.value })
            }
          />
          <input
            placeholder="producer Password"
            type="password"
            value={producerInput.password}
            onChange={(e) =>
              setProducerInput({ ...producerInput, password: e.target.value })
            }
          />
          <input
            placeholder="producer Address"
            value={producerInput.address}
            onChange={(e) =>
              setProducerInput({ ...producerInput, address: e.target.value })
            }
          />
          <input
            placeholder="producer Phone Number"
            value={producerInput.phoneNumber}
            onChange={(e) =>
              setProducerInput({
                ...producerInput,
                phoneNumber: e.target.value,
              })
            }
          />
          <input
            placeholder="producer Company Name"
            value={producerInput.companyName}
            onChange={(e) =>
              setProducerInput({
                ...producerInput,
                companyName: e.target.value,
              })
            }
          />
          <button type="submit">Register New Producer</button>
        </form>

        <div>Status: {isReady ? 'READY' : 'LOADING'}</div>
        {error && <div role="alert">{error}</div>}
      </div>
    </div>
  );
};

describe('UserContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('login should call loginUserService and storeAuthenticatedUser', async () => {
    (loginUserService as Mock).mockResolvedValue({
      dummyAuthenticatedUserCustomer,
    });
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: dummyUser.email },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: dummyUser.password },
    });

    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith(dummyUser);
      expect(storeAuthenticatedUser).toHaveBeenCalledWith(
        { dummyAuthenticatedUserCustomer },
        true,
      );
    });
  });

  test('registerUser should call registerUserService', async () => {
    (registerUserService as Mock).mockResolvedValue(undefined);
    const dummyUserRegister = {
      ...dummyUser,
      firstName: 'John',
      lastName: 'Doe',
      address: '123 street',
      phoneNumber: '1234567890',
    };

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('First Name'), {
      target: { value: 'John' },
    });
    fireEvent.change(screen.getByPlaceholderText('Last Name'), {
      target: { value: 'Doe' },
    });
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'password' },
    });
    fireEvent.change(screen.getByPlaceholderText('Address'), {
      target: { value: '123 street' },
    });
    fireEvent.change(screen.getByPlaceholderText('Phone Number'), {
      target: { value: '1234567890' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Register User/i }));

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
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);
    (changePasswordService as Mock).mockResolvedValue(undefined);

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });
    fireEvent.change(screen.getByPlaceholderText('Old Password'), {
      target: { value: 'oldPassword' },
    });
    fireEvent.change(screen.getByPlaceholderText('New Password'), {
      target: { value: 'newPassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Change Password/i }));

    await waitFor(() => {
      expect(changePasswordService).toHaveBeenCalledWith(
        'oldPassword',
        'newPassword',
        'abc123',
      );
    });
  });

  test('getProfile should call getProfileService', async () => {
    const mockProfile: Profile = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'test@test.com',
      phoneNumber: '0123456789',
      address: '123 rue Exemple',
    };
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);
    (getProfileService as Mock).mockImplementation(async (token: string) => {
      if (token === 'abc123') {
        return mockProfile;
      }
      throw new Error('Invalid token');
    });

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });
    fireEvent.click(screen.getByText('Fetch Profile'));

    await waitFor(() => {
      expect(getProfileService).toHaveBeenCalledWith('abc123');
      expect(screen.getByText('John')).toBeInTheDocument();
      expect(screen.getByText('Doe')).toBeInTheDocument();
      expect(screen.getByText('test@test.com')).toBeInTheDocument();
      expect(screen.getByText('0123456789')).toBeInTheDocument();
      expect(screen.getByText('123 rue Exemple')).toBeInTheDocument();
    });
  });

  test('registerNewManager should call registerNewManagerService', async () => {
    (registerNewManagerService as Mock).mockResolvedValue(undefined);

    const authenticatedUser = {
      role: 'manager',
      firstName: 'sun',
      token: 'abc123',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);
    const managerInput = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      address: '123 Street',
      phoneNumber: '0123456789',
    };
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });

    fireEvent.change(screen.getByPlaceholderText('manager First Name'), {
      target: { value: managerInput.firstName },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Last Name'), {
      target: { value: managerInput.lastName },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Email'), {
      target: { value: managerInput.email },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Password'), {
      target: { value: managerInput.password },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Address'), {
      target: { value: managerInput.address },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Phone Number'), {
      target: { value: managerInput.phoneNumber },
    });

    fireEvent.click(
      screen.getByRole('button', { name: /Register New Manager/i }),
    );

    await waitFor(() => {
      expect(registerNewManagerService).toHaveBeenCalledWith(
        managerInput,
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
    const producerInput = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.producer@example.com',
      password: 'producer123',
      address: '456 Producer Lane',
      phoneNumber: '0123456789',
      companyName: 'Producer Co.',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });

    fireEvent.change(screen.getByPlaceholderText('producer First Name'), {
      target: { value: producerInput.firstName },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Last Name'), {
      target: { value: producerInput.lastName },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Email'), {
      target: { value: producerInput.email },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Password'), {
      target: { value: producerInput.password },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Address'), {
      target: { value: producerInput.address },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Phone Number'), {
      target: { value: producerInput.phoneNumber },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Company Name'), {
      target: { value: producerInput.companyName },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /Register New Producer/i }),
    );
    await waitFor(() => {
      expect(registerNewProducerService).toHaveBeenCalledWith(
        producerInput,
        'abc123',
      );
    });
  });

  test('changePassword should throw error when non user connected', async () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /change Password/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non authentifié',
      );
    });
  });

  test('getProfile should throw error when non user connected', async () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Fetch Profile/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non authentifié',
      );
    });
  });

  test('registerNewProducer should throw error when non user connected', async () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Register New Producer/i }),
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non authentifié',
      );
    });
  });

  test('registerNewManager should throw error when non user connected', async () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Register New Manager/i }),
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non authentifié',
      );
    });
  });

  test('registerNewManager should throw error when user is not manager', async () => {
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);
    const managerInput = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      address: '123 Street',
      phoneNumber: '0123456789',
    };
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });

    fireEvent.change(screen.getByPlaceholderText('manager First Name'), {
      target: { value: managerInput.firstName },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Last Name'), {
      target: { value: managerInput.lastName },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Email'), {
      target: { value: managerInput.email },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Password'), {
      target: { value: managerInput.password },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Address'), {
      target: { value: managerInput.address },
    });
    fireEvent.change(screen.getByPlaceholderText('manager Phone Number'), {
      target: { value: managerInput.phoneNumber },
    });

    fireEvent.click(
      screen.getByRole('button', { name: /Register New Manager/i }),
    );
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non manager',
      );
    });
  });

  test('registerNewProducer should throw error when user is not manager', async () => {
    const authenticatedUser = {
      role: 'customer',
      firstName: 'John',
      token: 'abc123',
    };
    (loginUserService as Mock).mockResolvedValue(authenticatedUser);
    const producerInput = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.producer@example.com',
      password: 'producer123',
      address: '456 Producer Lane',
      phoneNumber: '0123456789',
      companyName: 'Producer Co.',
    };

    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText('login Email'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('login Password'), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByText('Login'));
    await waitFor(() => {
      expect(loginUserService).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password',
      });
    });

    fireEvent.change(screen.getByPlaceholderText('producer First Name'), {
      target: { value: producerInput.firstName },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Last Name'), {
      target: { value: producerInput.lastName },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Email'), {
      target: { value: producerInput.email },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Password'), {
      target: { value: producerInput.password },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Address'), {
      target: { value: producerInput.address },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Phone Number'), {
      target: { value: producerInput.phoneNumber },
    });
    fireEvent.change(screen.getByPlaceholderText('producer Company Name'), {
      target: { value: producerInput.companyName },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /Register New Producer/i }),
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Utilisateur non manager',
      );
    });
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
  });
});
