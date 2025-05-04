import { describe, beforeEach, test, vi, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BookingPage from '../BookingPage';
import '@testing-library/jest-dom';
import { BasketContext } from '../../../contexts/BasketContext.tsx';
import { MemoryRouter } from 'react-router-dom';
import { UserContext } from '../../../contexts/UserContext';
import dayjs from 'dayjs';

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
    batch: {
      id: 2,
      name: 'Carottes',
      description: 'Carotte croquantes parfaites pour vos repas.',
      unit: 'kg',
      type: 'Légume',
      unitPrice: 2.0,
      photoUrl:
        'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      availableQuantity: 30,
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
            registerNewManager: vi.fn(),
            registerNewProducer: vi.fn(),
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

  test('affiche le bouton de confirmation', () => {
    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    expect(screen.getByText(/Confirmer la réservation/i)).toBeInTheDocument();
  });

  test('affiicher le datepicker avec la date par defaut', () => {
    renderPage({
      authenticatedUser: mockedAuthenticatedUser,
      basket: mockBasket,
    });

    const getNextTuesdayOrThursday = (): string => {
      let date = dayjs().startOf('day');
      for (let i = 0; i < 7; i++) {
        date = date.add(1, 'day');
        const dayOfWeek = date.day();
        if (dayOfWeek === 2 || dayOfWeek === 4) {
          return date.format('YYYY-MM-DD');
        }
      }
      return date.format('YYYY-MM-DD');
    };

    const datePicker = screen.getByTestId('date-picker') as HTMLInputElement;
    expect(datePicker).toBeInTheDocument();
    expect(datePicker).toHaveValue(getNextTuesdayOrThursday());
  });
});
