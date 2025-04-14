import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProfilePage from '../../pages/ProfilePage';
import { UserContext } from '../../../contexts/UserContext';
import { UserContextType } from '../../../types/types';
import { describe, expect, test, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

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

const mockUserContext: UserContextType = {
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

const renderWithContext = () => {
  return render(
    <MemoryRouter>
      <UserContext.Provider value={mockUserContext}>
        <ProfilePage />
      </UserContext.Provider>
    </MemoryRouter>,
  );
};

describe('ProfilePage', () => {
  test("Affiche les informations de l'utilisateur s'il est connecté", async () => {
    renderWithContext();

    expect(mockUserContext.getProfile).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeTruthy();
      expect(screen.getByText('123 Main St')).toBeTruthy();
      expect(screen.getByText('johndoe@example.com')).toBeTruthy();
      expect(screen.getByText('1234567890')).toBeTruthy();
    });
  });

  test('Affiche le formulaire de changement de mot de passe lorsque le bouton est cliqué', async () => {
    renderWithContext();

    expect(screen.queryByLabelText(/Mot de passe actuel/i)).toBeNull();

    fireEvent.click(
      screen.getByRole('button', { name: /modifier le mot de passe/i }),
    );

    await waitFor(() =>
      expect(screen.getByTestId('new-password')).toBeTruthy(),
    );
    expect(screen.getByTestId('new-password')).toBeTruthy();
    expect(screen.getByTestId('confirm-password')).toBeTruthy();
  });
});
