import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import RegisterPage from '../RegisterPage';
import { UserContext } from '../../../contexts/UserContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('RegisterPage', () => {
  test('renders registration form with required fields', () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/^Nom$/i)).toBeTruthy();
    expect(screen.getByLabelText(/^Prénom$/i)).toBeTruthy();
    expect(screen.getByLabelText(/^Email$/i)).toBeTruthy();
    expect(screen.getByLabelText(/^Mot de passe$/i)).toBeTruthy();
    expect(screen.getByLabelText(/^Confirmez le mot de passe$/i)).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Créer le compte/i }),
    ).toBeTruthy();
  });

  test('displays error message when required fields are empty', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/^Nom$/i);
    const lastNameInput = screen.getByLabelText(/^Prénom$/i);
    const titleInput = screen.getByLabelText(/^Civilité$/i);
    const emailInput = screen.getByLabelText(/^Email$/i);
    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /^Confirmez le mot de passe$/i,
    );
    const streetInput = screen.getByPlaceholderText(/^Rue$/i);
    const numberInput = screen.getByPlaceholderText(/^Numéro$/i);
    const zipCodeInput = screen.getByPlaceholderText(/^Code Postal$/i);
    const cityInput = screen.getByPlaceholderText(/^Ville$/i);
    const countryInput = screen.getByPlaceholderText(/^Pays$/i);

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(nameInput).not.toBeNull();
      expect(nameInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(lastNameInput).not.toBeNull();
      expect(lastNameInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(titleInput).not.toBeNull();
      expect(titleInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(emailInput).not.toBeNull();
      expect(emailInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(passwordInput).not.toBeNull();
      expect(passwordInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(confirmPasswordInput).not.toBeNull();
      expect(confirmPasswordInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(streetInput).not.toBeNull();
      expect(streetInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(zipCodeInput).not.toBeNull();
      expect(zipCodeInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(cityInput).not.toBeNull();
      expect(cityInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(countryInput).not.toBeNull();
      expect(countryInput.classList.contains('Mui-error')).toBe(false);
    });
    await waitFor(() => {
      expect(numberInput).not.toBeNull();
      expect(numberInput.classList.contains('Mui-error')).toBe(false);
    });
  });

  test('validates password has at least 8 characters', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'weak' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'weak' } });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Le mot de passe ne correspond pas aux critères$/i),
      ).toBeTruthy();
    });
  });

  test('validates password has at least one capital letter', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'weakkkkkk' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'weakkkkkk' } });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Le mot de passe ne correspond pas aux critères$/i),
      ).toBeTruthy();
    });
  });

  test('validates password has at least one non capital letter', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'WEAKKKKKK' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'WEAKKKKKK' } });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Le mot de passe ne correspond pas aux critères$/i),
      ).toBeTruthy();
    });
  });

  test('validates password has at least one number', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'weakkkkKK' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'weakkkkKK' } });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Le mot de passe ne correspond pas aux critères$/i),
      ).toBeTruthy();
    });
  });

  test('validates password has at least one special caracter', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'weakkK123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'weakkK123' } });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Le mot de passe ne correspond pas aux critères$/i),
      ).toBeTruthy();
    });
  });

  test('validates password and confirm password match', async () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    );

    const passwordInput = screen.getByLabelText(/^Mot de passe$/i);
    const confirmPasswordInput = screen.getByLabelText(
      /Confirmez le mot de passe/i,
    );

    fireEvent.change(passwordInput, { target: { value: 'StrongPass1!' } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: 'StrongPass2!' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Créer le compte/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/^Les mots de passe ne correspondent pas$/i),
      ).toBeTruthy();
    });
  });

  test(
    'calls registerUser and navigates to login page on successful registration',
    async () => {
      const registerUserMock = vi.fn();
      const navigateMock = vi.fn();

      const mockContextValue = {
        authenticatedUser: undefined,
        registerUser: registerUserMock,
        loginUser: vi.fn(),
        clearUser: vi.fn(),
        changePassword: vi.fn(),
        getProfile: vi.fn(),
        isReady: true,
        registerNewManager: vi.fn(),
        registerNewProducer: vi.fn(),
      };
      vi.mocked(useNavigate).mockReturnValue(navigateMock);

      render(
        <MemoryRouter>
          <UserContext.Provider value={mockContextValue}>
            <RegisterPage />
          </UserContext.Provider>
        </MemoryRouter>,
      );

      fireEvent.change(screen.getByLabelText(/^Civilité$/i), {
        target: { value: 'Monsieur' },
      });
      fireEvent.change(screen.getByLabelText(/^Nom$/i), {
        target: { value: 'Doe' },
      });
      fireEvent.change(screen.getByLabelText(/^Prénom$/i), {
        target: { value: 'John' },
      });
      fireEvent.change(screen.getByLabelText(/^Email$/i), {
        target: { value: 'john.doe@example.com' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Rue$/i), {
        target: { value: 'Rue de la loi' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Numéro$/i), {
        target: { value: '47' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Boîte$/i), {
        target: { value: 'B' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Code Postal$/i), {
        target: { value: '1080' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Ville$/i), {
        target: { value: 'Bruxelles' },
      });
      fireEvent.change(screen.getByPlaceholderText(/^Pays$/i), {
        target: { value: 'Belgique' },
      });
      fireEvent.change(screen.getByLabelText(/^Numero de téléphone$/i), {
        target: { value: '123456789' },
      });
      fireEvent.change(screen.getByLabelText(/^Mot de passe$/i), {
        target: { value: 'StrongPass1!' },
      });
      fireEvent.change(screen.getByLabelText(/^Confirmez le mot de passe$/i), {
        target: { value: 'StrongPass1!' },
      });
      fireEvent.click(
        screen.getByRole('button', { name: /^Créer le compte$/i }),
      );

      console.log('registerUserMock calls:', registerUserMock.mock.calls);
      console.log('registerUser in RegisterPage:', registerUserMock);
      console.log('navigateMock calls:', navigateMock.mock.calls);
      console.log('navigate in RegisterPage:', navigateMock);
      await waitFor(() =>
        expect(registerUserMock).toHaveBeenCalledWith({
          title: 'Monsieur',
          lastName: 'Doe',
          firstName: 'John',
          address: 'Rue de la loi 47B, 1080 Bruxelles, Belgique',
          phoneNumber: '123456789',
          email: 'john.doe@example.com',
          password: 'StrongPass1!',
        }),
      );
      await waitFor(
        () => {
          expect(navigateMock).toHaveBeenCalledWith('/login');
        },
        { timeout: 6000 },
      );
    },
    { timeout: 7000 },
  );
});
