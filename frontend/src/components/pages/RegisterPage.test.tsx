/*import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import RegisterPage from './RegisterPage';
import { UserContext } from '../../contexts/UserContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('RegisterPage', () => {
  test('renders a form with all required inputs', () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const lastNameInput = screen.getByLabelText(/nom/i);
    const firstNameInput = screen.getByLabelText(/prénom/i);
    const streetInput = screen.getByLabelText(/rue/i);
    const numberInput = screen.getByLabelText(/numéro/i);
    const zipCodeInput = screen.getByLabelText(/code postal/i);
    const cityInput = screen.getByLabelText(/ville/i);
    const phoneNumberInput = screen.getByLabelText(/numéro de téléphone/i);
    const emailInput = screen.getByLabelText(/adresse mail/i);
    const passwordInput = screen.getByLabelText(/mot de passe/i);

    expect(lastNameInput).toBeTruthy();
    expect(firstNameInput).toBeTruthy();
    expect(streetInput).toBeTruthy();
    expect(numberInput).toBeTruthy();
    expect(zipCodeInput).toBeTruthy();
    expect(cityInput).toBeTruthy();
    expect(phoneNumberInput).toBeTruthy();
    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();
  });

  test('calls registerUser and navigates to LoginPage when the form is submitted', async () => {
    const registerUserMock = vi.fn(() => Promise.resolve());
    const navigateMock = vi.fn();
    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: registerUserMock,
      loginUser: vi.fn(),
      clearUser: vi.fn(),
    };
    vi.mocked(useNavigate).mockReturnValue(navigateMock);

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <RegisterPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    const lastNameInput = screen.getByLabelText(/nom/i);
    const firstNameInput = screen.getByLabelText(/prénom/i);
    const streetInput = screen.getByLabelText(/rue/i);
    const numberInput = screen.getByLabelText(/numéro/i);
    const zipCodeInput = screen.getByLabelText(/code postal/i);
    const cityInput = screen.getByLabelText(/ville/i);
    const phoneNumberInput = screen.getByLabelText(/numéro de téléphone/i);
    const emailInput = screen.getByLabelText(/adresse mail/i);
    const passwordInput = screen.getByLabelText(/mot de passe/i);
    const submitButton = screen.getByRole('button', {
      name: /créer le compte/i,
    });

    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(streetInput, { target: { value: 'Main St' } });
    fireEvent.change(numberInput, { target: { value: '123' } });
    fireEvent.change(zipCodeInput, { target: { value: '12345' } });
    fireEvent.change(cityInput, { target: { value: 'Anytown' } });
    fireEvent.change(phoneNumberInput, { target: { value: '555-555-5555' } });
    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    fireEvent.click(submitButton);

    await waitFor(() =>
      expect(registerUserMock).toHaveBeenCalledWith({
        lastName: 'Doe',
        firstName: 'John',
        street: 'Main St',
        number: '123',
        zipCode: '12345',
        city: 'Anytown',
        phoneNumber: '555-555-5555',
        email: 'john.doe@example.com',
        password: 'password123',
        adress: 'Main St 123 12345 Anytown',
      }),
    );

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/login'));
  });

  test('does not submit the form if required fields are empty', async () => {
    const registerUserMock = vi.fn();
    const navigateMock = vi.fn();
    const mockContextValue = {
      authenticatedUser: undefined,
      registerUser: registerUserMock,
      loginUser: vi.fn(),
      clearUser: vi.fn(),
    };
    vi.mocked(useNavigate).mockReturnValue(navigateMock);

    render(
      <MemoryRouter>
        <UserContext.Provider value={mockContextValue}>
          <RegisterPage />
        </UserContext.Provider>
      </MemoryRouter>,
    );

    const submitButton = screen.getByRole('button', {
      name: /créer le compte/i,
    });

    fireEvent.click(submitButton);

    expect(registerUserMock).not.toHaveBeenCalled();
    expect(navigateMock).not.toHaveBeenCalled();
  });
});
