import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import LoginPage from './LoginPage';
import { UserContext } from '../../contexts/UserContext';
import '@testing-library/jest-dom';


vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('LoginPage', () => {
  test('renders a form with username and password inputs', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();
  });

  test('calls loginUser without remember me and navigates to HomePage when the form is submitted', async () => {
    const loginUserMock = vi.fn((user, rememberMe) => {
      if (rememberMe) {
        localStorage.setItem('authenticatedUser', JSON.stringify(user));
      }
      return Promise.resolve();
    });
    const navigateMock = vi.fn();
    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: vi.fn(),
      loginUser: loginUserMock,
      clearUser: vi.fn(),
    };
    vi.mocked(useNavigate).mockReturnValue(navigateMock);

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <LoginPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', {
      name: /s'authentifier/i,
    });

    fireEvent.change(emailInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'testpassword' } });
    fireEvent.click(submitButton);

    expect(loginUserMock).toHaveBeenCalledWith(
      { email: 'testuser', password: 'testpassword' },
      false,
    );
    expect(localStorage.getItem('authenticatedUser')).toBeNull();

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/'));
  });

  test('calls loginUser with remember me and navigates to HomePage when the form is submitted', async () => {
    const loginUserMock = vi.fn((user, rememberMe) => {
      if (rememberMe) {
        localStorage.setItem('authenticatedUser', JSON.stringify(user));
      }
      return Promise.resolve();
    });
    const navigateMock = vi.fn();
    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: vi.fn(),
      loginUser: loginUserMock,
      clearUser: vi.fn(),
    };
    vi.mocked(useNavigate).mockReturnValue(navigateMock);

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <LoginPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const rememberMeCheckbox = screen.getByLabelText(/Se souvenir de moi/i);
    const submitButton = screen.getByRole('button', {
      name: /s'authentifier/i,
    });

    fireEvent.change(emailInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'testpassword' } });
    fireEvent.click(rememberMeCheckbox);
    fireEvent.click(submitButton);

    expect(loginUserMock).toHaveBeenCalledWith(
      { email: 'testuser', password: 'testpassword' },
      true,
    );
    expect(localStorage.getItem('authenticatedUser')).not.toBeNull();

    const storedUser = localStorage.getItem('authenticatedUser');
    expect(storedUser).not.toBeNull();
    const parsedStoredUser = storedUser ? JSON.parse(storedUser) : {};
    expect(parsedStoredUser).toEqual({
      email: 'testuser',
      password: 'testpassword',
    });

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/'));
  });

  test('navigates to HomePage when the user is already authenticated', async () => {
    const navigateMock = vi.fn();
    const mockContextValue = {
      authenticatedUser: { email: 'testuser', firstName: 'Test', token: 'testtoken' },
      registerUser: vi.fn(),
      loginUser: vi.fn(),
      clearUser: vi.fn(),
    };
    vi.mocked(useNavigate).mockReturnValue(navigateMock);
    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <LoginPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );
    expect(localStorage.getItem('authenticatedUser')).not.toBeNull();

    expect(navigateMock).toHaveBeenCalledWith('/');
  });

  test('return not found error when the user is not found', async () => {
    const loginUserMock = vi.fn().mockRejectedValueOnce(new Error('User not found'));

    const navigateMock = vi.fn();

    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: vi.fn(),
      loginUser: loginUserMock,
      clearUser: vi.fn(),
    };

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <LoginPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', {
      name: /s'authentifier/i,
    });

    fireEvent.change(emailInput, { target: { value: 'nonexistent@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'testpassword' } });
    fireEvent.click(submitButton);

    await waitFor(() => expect(screen.getByText(/Cet email n'existe pas. Veuillez créer un compte./i)).toBeInTheDocument());

    expect(navigateMock).not.toHaveBeenCalled();
  });

  test('return password incorrect error when the password dont match the email', async () => {
    const loginUserMock = vi.fn().mockRejectedValueOnce(new Error('Password incorrect'));

    const navigateMock = vi.fn();

    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: vi.fn(),
      loginUser: loginUserMock,
      clearUser: vi.fn(),
    };

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <LoginPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', {
      name: /s'authentifier/i,
    });

    fireEvent.change(emailInput, { target: { value: 'existent@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
    fireEvent.click(submitButton);

    await waitFor(() => expect(screen.getByText(/Mot de passe incorrect./i)).toBeInTheDocument());

    expect(navigateMock).not.toHaveBeenCalled();
  });

});

