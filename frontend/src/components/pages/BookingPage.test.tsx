import { describe, beforeEach, test, vi, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BookingPage from './BookingPage';
import '@testing-library/jest-dom';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { MemoryRouter } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContext';

const mockFinalizeBasket = vi.fn().mockImplementation(async () => {
  return { success: true };
});
const mockClearBasket = vi.fn();

const mockedAuthenticatedUser = {
  firstName: 'John',
  token: 'dummyToken',
  role: 'customer',
};

const mockBasket = [
  {
    batche: {
      id: 2,
      product: {
        name: 'Carottes',
        description: 'Carotte croquantes parfaites pour vos repas.',
        unit: 'kg',
        type: 'Légume',
      },
      unitPrice: 2.0,
      availabilityDate: '2025-04-12',
      photo: {
        id: '1',
        url: 'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      stock: 30,
      soldQuantity: 10,
      reserverdQuantity: 3,
      status: 'available',
    },
    quantity: 2,
  },
];

describe('BookingPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  const renderPage = ({
    basket = mockBasket,
    authenticatedUser = mockedAuthenticatedUser,
    isReady = true,
  }: {
    basket?: typeof mockBasket;
    authenticatedUser?: typeof mockedAuthenticatedUser | undefined;
    isReady?: boolean;
  } = {}) => {
    render(
      <MemoryRouter>
        <UserContext.Provider
          value={{
            authenticatedUser,
            isReady,
            clearUser: vi.fn(),
            getProfile: vi.fn(),
            registerUser: vi.fn(),
            loginUser: vi.fn(),
            changePassword: vi.fn(),
          }}
        >
          <BasketContext.Provider
            value={{
              basket,
              clearBasket: mockClearBasket,
              finalizeBasket: mockFinalizeBasket,
              addToBasket: vi.fn(),
              removeFromBasket: vi.fn(),
              updateQuantity: vi.fn(),
            }}
          >
            <BookingPage />
          </BasketContext.Provider>
        </UserContext.Provider>
      </MemoryRouter>,
    );
  };

  test('affiche message si panier vide', () => {
    renderPage({ authenticatedUser: mockedAuthenticatedUser, basket: [] });

    expect(screen.getByText(/Votre panier est vide/i)).toBeInTheDocument();
  });

  test('affiche les produits du panier', () => {
    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    expect(screen.getByText(/Carottes/i)).toBeInTheDocument();
  });

  test('prevents confirmation when no pickup date is selected', async () => {
    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    fireEvent.click(screen.getByText(/Confirmer la réservation/i));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(window.alert).toHaveBeenCalledWith(
      'Veuillez sélectionner une date valide.',
    );
  });

  test('prevents confirmation when its not tuesday or thursday ', () => {
    const mockAlert = vi.spyOn(window, 'alert').mockImplementation(() => {});

    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
      target: { value: '2025-04-13' }, // Dimanche
    });
    fireEvent.click(screen.getByText(/Confirmer la réservation/i));

    expect(mockAlert).toHaveBeenCalledWith(
      'La date de réservation doit être un mardi ou jeudi.',
    );
  });

  test('prevents confirmations if its in the past', () => {
    const mockAlert = vi.spyOn(window, 'alert').mockImplementation(() => {});

    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
      target: { value: '2025-02-04' }, // date passée
    });
    fireEvent.click(screen.getByText(/Confirmer la réservation/i));

    expect(mockAlert).toHaveBeenCalledWith(
      'La date de réservation doit être dans le futur.',
    );
  });
});
