import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasswordForm from './PasswordForm';
import { UserContext } from '../../contexts/UserContext';
import { describe, expect, test, vi, beforeEach } from 'vitest';
import { UserContextType } from '../../types/types';

// Mock user data
const mockProfile = {
  firstName: 'John',
  lastName: 'Doe',
  address: '123 Main St',
  email: 'johndoe@example.com',
  phoneNumber: '1234567890',
};

const MockAuthenticatedUser = {
  firstName: 'John',
  token: '1234567890',
  role: 'customer',
};

const mockChangePassword = vi.fn();

// Mocking UserContext
const mockUserContext = {
  authenticatedUser: MockAuthenticatedUser,
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  clearUser: vi.fn(),
  changePassword: vi.fn(),
  getProfile: vi.fn(() => Promise.resolve(mockProfile)),
  isReady: true,
  registerNewManager: vi.fn(),
  registerNewProducer: vi.fn(),
};

vi.mock('../../models/userServices', () => ({
  changePassword: vi.fn(
    (
      currentPassword: string,
      newPassword: string,
      authenticatedUser: typeof MockAuthenticatedUser,
    ) => {
      return new Promise((resolve, reject) => {
        if (authenticatedUser && currentPassword && newPassword) {
          resolve({ success: true });
        } else {
          reject(new Error('Invalid input'));
        }
      });
    },
  ),
}));

// Render utility for tests
const renderWithContext = (context: UserContextType) => {
  return render(
    <UserContext.Provider value={context}>
      <PasswordForm onSubmit={mockChangePassword} />
    </UserContext.Provider>,
  );
};

describe('PasswordForm', () => {
  beforeEach(() => {
    renderWithContext(mockUserContext);
  });

  test('renders form inputs and submit button', () => {
    expect(screen.getByTestId('current-password')).toBeTruthy();
    expect(screen.getByTestId('new-password')).toBeTruthy();
    expect(screen.getByTestId('confirm-password')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Modifier le mot de passe/i }),
    ).toBeTruthy();
  });

  test('shows error when passwords do not match', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByTestId('current-password').querySelector('input')!,
      'oldPassword123!',
    );
    await user.type(
      screen.getByTestId('new-password').querySelector('input')!,
      'NewPass123!',
    );
    await user.type(
      screen.getByTestId('confirm-password').querySelector('input')!,
      'NewPass1234!',
    );

    await user.click(
      screen.getByRole('button', { name: /Modifier le mot de passe/i }),
    );

    await waitFor(() => {
      expect(
        screen.queryByText(/Les mots de passe ne correspondent pas/i),
      ).toBeTruthy();
    });
  });

  test('shows error when new password does not meet criteria', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByTestId('current-password').querySelector('input')!,
      'oldPassword123!',
    );
    await user.type(
      screen.getByTestId('new-password').querySelector('input')!,
      'short',
    );
    await user.type(
      screen.getByTestId('confirm-password').querySelector('input')!,
      'short',
    );

    await user.click(
      screen.getByRole('button', { name: /Modifier le mot de passe/i }),
    );

    await waitFor(() => {
      expect(
        screen.queryByText(
          /Le mot de passe doit contenir au moins 8 caractères/i,
        ),
      ).toBeTruthy();
    });
  });

  test('submits form when all inputs are valid', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByTestId('current-password').querySelector('input')!,
      'oldPassword123!',
    );
    await user.type(
      screen.getByTestId('new-password').querySelector('input')!,
      'NewPassword123!',
    );
    await user.type(
      screen.getByTestId('confirm-password').querySelector('input')!,
      'NewPassword123!',
    );

    await user.click(
      screen.getByRole('button', { name: /Modifier le mot de passe/i }),
    );

    await waitFor(() => {
      expect(mockChangePassword).toHaveBeenCalledTimes(1);
      expect(mockChangePassword).toHaveBeenCalledWith(
        'oldPassword123!',
        'NewPassword123!',
      );
    });
  });
});
