import { describe, beforeEach, test, vi, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BookingPage from './BookingPage';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { getAuthenticatedUser } from '../../utils/session';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../utils/session', () => ({
  getAuthenticatedUser: vi.fn(),
}));

vi.mock('../../models/BookingModel', () => ({
  postFinalize: vi.fn().mockResolvedValue({ success: true }),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
  };
});

const mockBasket = [
  {
    batch: {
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
const authenticatedUser = {
  email: 'testuser',
  firstName: 'Test',
  token: 'testtoken',
};

describe('BookingPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  // test('renders a message if the user is not authenticated', () => {
  //   vi.mocked(getAuthenticatedUser).mockReturnValue(undefined);
  //   vi.mocked(useBasketStore).mockReturnValue({
  //     basket: [],
  //     clearBasket: vi.fn(),
  //   });
  //   render(
  //     <MemoryRouter>
  //       <BookingPage />
  //     </MemoryRouter>,
  //   );
  //   expect(screen.getByText(/Vous devez être connecté./i)).toBeTruthy();
  // });

  test('renders batchs in the basket', () => {
    vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
    render(
      <BasketContext.Provider
        value={{
          basket: mockBasket,
          clearBasket: vi.fn(),
          addToBasket: vi.fn(),
          removeFromBasket: vi.fn(),
          updateQuantity: vi.fn(),
        }}
      >
        <MemoryRouter>
          <BookingPage />
        </MemoryRouter>
      </BasketContext.Provider>,
    );
    expect(screen.getByText(/Carottes/i)).toBeTruthy();
  });

  test('renders a message if the basket is empty', () => {
    vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
    render(
      <BasketContext.Provider
        value={{
          basket: [],
          clearBasket: vi.fn(),
          addToBasket: vi.fn(),
          removeFromBasket: vi.fn(),
          updateQuantity: vi.fn(),
        }}
      >
        <MemoryRouter>
          <BookingPage />
        </MemoryRouter>
      </BasketContext.Provider>,
    );
    expect(screen.getByText(/Votre panier est vide/i)).toBeTruthy();
  });

  test('prevents confirmation when no pickup date is selected', async () => {
    vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
    render(
      <BasketContext.Provider
        value={{
          basket: mockBasket,
          clearBasket: vi.fn(),
          addToBasket: vi.fn(),
          removeFromBasket: vi.fn(),
          updateQuantity: vi.fn(),
        }}
      >
        <MemoryRouter>
          <BookingPage />
        </MemoryRouter>
      </BasketContext.Provider>,
    );
    fireEvent.click(screen.getByText(/Confirmer la réservation/i));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(window.alert).toHaveBeenCalledWith(
      'Veuillez sélectionner une date valide.',
    );
  });

  test('prevents confirmation when pickup date is not a weekday', () => {
    vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
    render(
      <BasketContext.Provider
        value={{
          basket: mockBasket,
          clearBasket: vi.fn(),
          addToBasket: vi.fn(),
          removeFromBasket: vi.fn(),
          updateQuantity: vi.fn(),
        }}
      >
        <MemoryRouter>
          <BookingPage />
        </MemoryRouter>
      </BasketContext.Provider>,
    );
    fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
      target: { value: '2025-04-13' }, // Samedi
    });
    fireEvent.click(screen.getByText(/Confirmer la réservation/i));
    expect(window.alert).toHaveBeenCalledWith(
      'La date de réservation doit être un jour de semaine (lundi au vendredi).',
    );
  });

  test('prevents confirmation when pickup date is in the past', () => {
    vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
    render(
      <BasketContext.Provider
        value={{
          basket: mockBasket,
          clearBasket: vi.fn(),
          addToBasket: vi.fn(),
          removeFromBasket: vi.fn(),
          updateQuantity: vi.fn(),
        }}
      >
        <MemoryRouter>
          <BookingPage />
        </MemoryRouter>
      </BasketContext.Provider>,
    );
    fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
      target: { value: '2023-01-02' }, // Date dans le passé
    });
    fireEvent.click(screen.getByText(/Confirmer la réservation/i));
    expect(window.alert).toHaveBeenCalledWith(
      'La date de réservation doit être dans le futur.',
    );
  });

  // test('calls postFinalize with the correct reservation data', () => {
  //   vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
  //   render(
  //     <BasketContext.Provider
  //       value={{
  //         basket: mockBasket,
  //         clearBasket: vi.fn(),
  //         addToBasket: vi.fn(),
  //         removeFromBasket: vi.fn(),
  //         updateQuantity: vi.fn(),
  //       }}
  //     >
  //       <MemoryRouter>
  //         <BookingPage />
  //       </MemoryRouter>
  //     </BasketContext.Provider>,
  //   );
  //   fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
  //     target: { value: '2025-04-14' },
  //   });
  //   fireEvent.click(screen.getByText(/Confirmer la réservation/i));
  //   expect(postFinalize).toHaveBeenCalledWith({
  //     products: [{ id: '2', quantity: 2 }],
  //     retrievalDate: '2025-04-14',
  //   });
  // });

  // test('clears the basket after confirmation', async () => {
  //   vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
  //   const clearBasketMock = vi.fn();
  //   render(
  //     <BasketContext.Provider
  //       value={{
  //         basket: mockBasket,
  //         clearBasket: clearBasketMock,
  //         addToBasket: vi.fn(),
  //         removeFromBasket: vi.fn(),
  //         updateQuantity: vi.fn(),
  //       }}
  //     >
  //       <MemoryRouter>
  //         <BookingPage />
  //       </MemoryRouter>
  //     </BasketContext.Provider>,
  //   );
  //   const navigateMock = vi.fn();
  //   vi.mocked(useNavigate).mockReturnValue(navigateMock);
  //   fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
  //     target: { value: '2025-04-14' },
  //   });
  //   fireEvent.click(screen.getByText(/Confirmer la réservation/i));
  //   await new Promise((r) => setTimeout(r, 0));
  //   expect(postFinalize).toHaveBeenCalledWith({
  //     products: [{ id: '2', quantity: '2' }],
  //     retrievalDate: '2025-04-14',
  //     },
  //     authenticatedUser.token,
  //   );
  //   expect(clearBasketMock).toHaveBeenCalled();
  //   expect(navigateMock).toHaveBeenCalledWith('/');
  // });

  // test('navigates to the home page after confirmation', async () => {
  //   vi.mocked(getAuthenticatedUser).mockReturnValue(authenticatedUser);
  //   render(
  //     <BasketContext.Provider
  //       value={{
  //         basket: mockBasket,
  //         clearBasket: vi.fn(),
  //         addToBasket: vi.fn(),
  //         removeFromBasket: vi.fn(),
  //         updateQuantity: vi.fn(),
  //       }}
  //     >
  //       <MemoryRouter>
  //         <BookingPage />
  //       </MemoryRouter>
  //     </BasketContext.Provider>,
  //   );
  //   const navigateMock = vi.fn();
  //   vi.mocked(useNavigate).mockReturnValue(navigateMock);
  //   fireEvent.change(screen.getByLabelText(/Date de récupération/i), {
  //     target: { value: '2025-04-14' }, // Date valide
  //   });
  //   fireEvent.click(screen.getByText(/Confirmer la réservation/i));

  //   await new Promise((r) => setTimeout(r, 0));
  //   expect(postFinalize).toHaveBeenCalledWith({
  //     products: [{ id: '2', quantity: '2' }],
  //     retrievalDate: '2025-04-14',
  //     },
  //     'dummyToken',
  //   );

  //   await waitFor(
  //     () => {
  //       expect(navigateMock).toHaveBeenCalledWith('/');
  //     },
  //     { timeout: 3000 },
  //   );
  // });
});
