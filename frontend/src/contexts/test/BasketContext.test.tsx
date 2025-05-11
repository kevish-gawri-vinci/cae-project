import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BasketContext, BasketContextProvider } from '../BasketContext';
import { useContext } from 'react';
import { beforeEach, describe, expect, Mock, test, vi } from 'vitest';
import { BasketContextType, Reservation } from '../../types/basketTypes';
import { Batch } from '../../types/batchTypes';
import { postFinalizeService } from '../../models/BookingService';
import { UserContext } from '../UserContext';
import '@testing-library/jest-dom';

vi.mock('../../models/BookingService', () => ({
  postFinalizeService: vi.fn(),
}));

const sampleBatch: Batch = {
  id: 1,
  name: 'Test Batch',
  description: 'Test Description',
  unitPrice: 100,
  photoUrl: 'test.jpg',
  availableQuantity: 10,
  unit: 'kg',
  type: 'vegetable',
};

const TestComponent = () => {
  const {
    basket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    updateQuantity,
    finalizeBasket,
  } = useContext<BasketContextType>(BasketContext);
  return (
    <div>
      <h2>Test BasketContext</h2>

      <input data-testid="quantity-input" type="number" defaultValue="1" />
      <button
        data-testid="add-button"
        onClick={() => {
          const quantity = parseInt(
            (
              document.querySelector(
                '[data-testid="quantity-input"]',
              ) as HTMLInputElement
            ).value,
          );
          addToBasket(sampleBatch, quantity);
        }}
      >
        Ajouter au panier
      </button>
      <button
        data-testid="remove-button"
        onClick={() => removeFromBasket(sampleBatch.id)}
      >
        Retirer du panier
      </button>
      <button
        data-testid="update-button"
        onClick={() => {
          const quantity = parseInt(
            (
              document.querySelector(
                '[data-testid="quantity-input"]',
              ) as HTMLInputElement
            ).value,
          );
          updateQuantity(sampleBatch.id, quantity);
        }}
      >
        Mettre à jour quantité
      </button>
      <button data-testid="clear-button" onClick={() => clearBasket()}>
        Vider le panier
      </button>

      <h3>Finalisation du panier</h3>
      <input
        data-testid="delivery-date-input"
        type="date"
        defaultValue="2025-05-01"
      />
      <button
        data-testid="finalize-button"
        onClick={async () => {
          const bookingData: Reservation = {
            retrievalDate: (
              document.querySelector(
                '[data-testid="delivery-date-input"]',
              ) as HTMLInputElement
            ).value,
            products: basket.map((item) => ({
              id: item.batch.id.toString(),
              quantity: item.quantity.toString(),
            })),
          };
          try {
            await finalizeBasket(bookingData);
            const messageDiv = document.createElement('div');
            messageDiv.setAttribute('data-testid', 'message');
            messageDiv.textContent = 'Panier finalisé avec succès !';
            document.body.appendChild(messageDiv);
          } catch (error) {
            const messageDiv = document.createElement('div');
            messageDiv.setAttribute('data-testid', 'message');
            messageDiv.textContent = 'Erreur lors de la finalisation';
            document.body.appendChild(messageDiv);
          }
        }}
      >
        Finaliser le panier
      </button>

      <ul data-testid="basket">
        {basket.map((item) => (
          <li key={item.batch.id}>
            {item.batch.name} - {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

describe('BasketContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  test('should add a batch to the basket', () => {
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: {
            token: 'fake-token',
            role: 'customer',
            firstName: 'Test',
          },
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          clearUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
          isReady: true,
        }}
      >
        <BasketContextProvider>
          <TestComponent />
        </BasketContextProvider>
      </UserContext.Provider>,
    );

    const quantityInput = screen.getByTestId('quantity-input');
    fireEvent.change(quantityInput, { target: { value: '3' } });

    const addButton = screen.getByTestId('add-button');
    fireEvent.click(addButton);

    const basketItems = screen
      .getAllByTestId('basket')[0]
      .querySelectorAll('li');
    expect(basketItems.length).toBe(1);
    expect(basketItems[0].textContent).toContain('Test Batch'); // nom du sampleBatch
    expect(basketItems[0].textContent).toContain('3');
  });

  test('should remove a batch from the basket', () => {
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: {
            token: 'fake-token',
            role: 'customer',
            firstName: 'Test',
          },
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          clearUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
          isReady: true,
        }}
      >
        <BasketContextProvider>
          <TestComponent />
        </BasketContextProvider>
        ,
      </UserContext.Provider>,
    );

    fireEvent.change(screen.getByTestId('quantity-input'), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByTestId('add-button'));
    fireEvent.click(screen.getByTestId('remove-button'));

    const basketItems = screen.getByTestId('basket').querySelectorAll('li');
    expect(basketItems.length).toBe(0);
  });

  test('should clear the basket', () => {
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: {
            token: 'fake-token',
            role: 'customer',
            firstName: 'Test',
          },
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          clearUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
          isReady: true,
        }}
      >
        <BasketContextProvider>
          <TestComponent />
        </BasketContextProvider>
        ,
      </UserContext.Provider>,
    );

    fireEvent.change(screen.getByTestId('quantity-input'), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByTestId('add-button'));
    fireEvent.click(screen.getByTestId('clear-button'));

    const basketItems = screen.getByTestId('basket').querySelectorAll('li');
    expect(basketItems.length).toBe(0);
  });

  test('should update the quantity of a batch in the basket', () => {
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: {
            token: 'fake-token',
            role: 'customer',
            firstName: 'Test',
          },
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          clearUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
          isReady: true,
        }}
      >
        <BasketContextProvider>
          <TestComponent />
        </BasketContextProvider>
        ,
      </UserContext.Provider>,
    );

    fireEvent.change(screen.getByTestId('quantity-input'), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByTestId('add-button'));
    fireEvent.change(screen.getByTestId('quantity-input'), {
      target: { value: '5' },
    });
    fireEvent.click(screen.getByTestId('update-button'));

    const basketItems = screen.getByTestId('basket').querySelectorAll('li');
    expect(basketItems[0].textContent).toContain('5');
  });

  test('should finalize the basket', async () => {
    (postFinalizeService as Mock).mockResolvedValueOnce({
      message: 'Panier finalisé avec succès !',
      ok: true,
    });
    render(
      <UserContext.Provider
        value={{
          authenticatedUser: {
            token: 'fake-token',
            role: 'customer',
            firstName: 'Test',
          },
          registerUser: vi.fn(),
          loginUser: vi.fn(),
          clearUser: vi.fn(),
          changePassword: vi.fn(),
          getProfile: vi.fn(),
          registerNewManager: vi.fn(),
          registerNewProducer: vi.fn(),
          isReady: true,
        }}
      >
        <BasketContextProvider>
          <TestComponent />
        </BasketContextProvider>
        ,
      </UserContext.Provider>,
    );

    fireEvent.change(screen.getByTestId('quantity-input'), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByTestId('add-button'));
    fireEvent.change(screen.getByTestId('delivery-date-input'), {
      target: { value: '2025-06-01' },
    });
    fireEvent.click(screen.getByTestId('finalize-button'));

    await waitFor(() => {
      expect(postFinalizeService).toHaveBeenCalledWith(
        {
          retrievalDate: '2025-06-01',
          products: [{ id: '1', quantity: '2' }],
        },
        'fake-token',
      );
      expect(screen.getByTestId('message').textContent).toBe(
        'Panier finalisé avec succès !',
      );
    });
  });
});
