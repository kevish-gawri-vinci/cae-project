import { render, screen, fireEvent } from '@testing-library/react';
import { BasketContext, BasketContextProvider } from '../BasketContext';
import { useContext, useState } from 'react';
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
  const [quantityInput, setQuantityInput] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState('2025-05-01');
  const [finalizeMessage, setFinalizeMessage] = useState('');

  const handleAdd = () => {
    addToBasket(sampleBatch, quantityInput);
  };
  const handleRemove = () => {
    removeFromBasket(sampleBatch.id);
  };
  const handleUpdateQuantity = () => {
    updateQuantity(sampleBatch.id, quantityInput);
  };
  const handleClear = () => {
    clearBasket();
  };
  const handleFinalize = async () => {
    const bookingData: Reservation = {
      retrievalDate: deliveryDate,
      products: basket.map((item) => ({
        id: item.batch.id.toString(),
        quantity: item.quantity.toString(),
      })),
    };
    console.log('Finalizing basket with data:', bookingData);
    try {
      await finalizeBasket(bookingData);
      setFinalizeMessage('Panier finalisé avec succès !');
    } catch (error: any) {
      setFinalizeMessage('Erreur lors de la finalisation : ' + error.message);
    }
  };
  return (
    <div>
      <h2>Test BasketContext</h2>

      <input
        type="number"
        value={quantityInput}
        onChange={(e) => setQuantityInput(Number(e.target.value))}
        placeholder="Quantité"
      />
      <button onClick={handleAdd}>Ajouter au panier</button>
      <button onClick={handleRemove}>Retirer du panier</button>
      <button onClick={handleUpdateQuantity}>Mettre à jour quantité</button>
      <button onClick={handleClear}>Vider le panier</button>

      <h3>Finalisation du panier</h3>
      <input
        type="date"
        value={deliveryDate}
        onChange={(e) => setDeliveryDate(e.target.value)}
      />
      <button onClick={handleFinalize}>Finaliser le panier</button>

      {finalizeMessage && <p>{finalizeMessage}</p>}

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
          ,
        </UserContext.Provider>,
      );

    const quantityInput = screen.getByPlaceholderText('Quantité');
    fireEvent.change(quantityInput, { target: { value: '2' } });

    const addButton = screen.getByText('Ajouter au panier');
    fireEvent.click(addButton);

    const basketItems = screen
      .getAllByTestId('basket')[0]
      .querySelectorAll('li');

    expect(basketItems.length).toBe(1);
    expect(basketItems[0].textContent).toContain('Test Batch'); // nom du sampleBatch
    expect(basketItems[0].textContent).toContain('2');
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

    const quantityInput = screen.getByPlaceholderText('Quantité');
    fireEvent.change(quantityInput, { target: { value: '2' } });

    const addButton = screen.getByText('Ajouter au panier');
    fireEvent.click(addButton);

    const removeButton = screen.getByText('Retirer du panier');
    fireEvent.click(removeButton);

    const basketItems = screen
      .getAllByTestId('basket')[0]
      .querySelectorAll('li');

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

    const quantityInput = screen.getByPlaceholderText('Quantité');
    fireEvent.change(quantityInput, { target: { value: '2' } });

    const addButton = screen.getByText('Ajouter au panier');
    fireEvent.click(addButton);

    const clearButton = screen.getByText('Vider le panier');
    fireEvent.click(clearButton);

    const basketItems = screen
      .getAllByTestId('basket')[0]
      .querySelectorAll('li');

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

    const quantityInput = screen.getByPlaceholderText('Quantité');
    fireEvent.change(quantityInput, { target: { value: '2' } });

    const addButton = screen.getByText('Ajouter au panier');
    fireEvent.click(addButton);

    fireEvent.change(quantityInput, { target: { value: '5' } });

    const updateButton = screen.getByText('Mettre à jour quantité');
    fireEvent.click(updateButton);

    const basketItems = screen
      .getAllByTestId('basket')[0]
      .querySelectorAll('li');

    expect(basketItems.length).toBe(1);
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

    const quantityInput = screen.getByPlaceholderText('Quantité');
    fireEvent.change(quantityInput, { target: { value: '2' } });

    const addButton = screen.getByText('Ajouter au panier');
    fireEvent.click(addButton);

    const deliveryDateInput = screen.getByDisplayValue('2025-05-01');
    fireEvent.change(deliveryDateInput, {
      target: { value: '2025-06-01' },
    });

    const finalizeButton = screen.getByText('Finaliser le panier');
    fireEvent.click(finalizeButton);

    expect(postFinalizeService).toHaveBeenCalledWith(
        {
            retrievalDate: '2025-06-01',
            products: [
              {
                id: '1',
                quantity: '2',
              },
            ],
          },
          'fake-token',
    );

    const message = await screen.findByText('Panier finalisé avec succès !');
    expect(message).toBeInTheDocument();
  });
});
