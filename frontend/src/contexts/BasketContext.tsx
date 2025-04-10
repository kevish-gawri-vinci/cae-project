import {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
} from 'react';

import {
  BasketContextType,
  BasketBatch,
  Reservation,
} from '../types/basketTypes';
import { Batche } from '../types/batcheTypes';

import { UserContext } from './UserContext';
import { UserContextType } from '../types/types';
import { postFinalizeService } from '../models/BookingService';

const defaultBasketContext: BasketContextType = {
  basket: [],
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
  updateQuantity: () => {},
  finalizeBasket: async () => {},
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const [basket, setBasket] = useState<BasketBatch[]>([]);

  useEffect(() => {
    if (!authenticatedUser || authenticatedUser?.role !== 'customer') {
      setBasket([]);
      return;
    }

    const storedBasket = localStorage.getItem('basket');
    setBasket(storedBasket ? JSON.parse(storedBasket) : []);
  }, [authenticatedUser]);

  useEffect(() => {
    if (authenticatedUser?.role === 'customer') {
      localStorage.setItem('basket', JSON.stringify(basket));
    }
  }, [basket, authenticatedUser]);

  const addToBasket = (newBatch: Batche, quantity: number) => {
    setBasket((prev) => {
      const exists = prev.some(
        (basketBatch) => basketBatch.batche.id === newBatch.id,
      );
      if (exists) {
        alert('Ce produit est déjà dans le panier !');
        return prev;
      }
      return [...prev, { batche: newBatch, quantity: quantity }];
    });
  };

  const removeFromBasket = (id: number) => {
    setBasket((prev) =>
      prev.filter((basketBatch) => basketBatch.batche.id !== id),
    );
  };

  const clearBasket = () => {
    setBasket([]);
    localStorage.removeItem('basket');
  };

  const updateQuantity = (id: number, quantity: number) => {
    setBasket((prev) =>
      prev.map((basketBatch) =>
        basketBatch.batche.id === id
          ? { ...basketBatch, quantity }
          : basketBatch,
      ),
    );
  };

  const finalizeBasket = async (reservation: Reservation) => {
    if (!authenticatedUser) {
      alert('Vous devez être connecté pour finaliser votre réservation.');
      return;
    }
    try {
      const token = authenticatedUser.token;
      const response = await postFinalizeService(reservation, token);
      if (response.ok) {
        alert('Réservation finalisée avec succès !');
        clearBasket();
      } else {
        const errorText = await response.text();
        alert(`Erreur lors de la finalisa réservation: ${errorText}`);
      }
    } catch (error) {
      console.error('Erreur lors de la réservation:', error);
      alert('Une erreur est survenue lors de la réservation.');
    }
  };

  const myContext: BasketContextType = {
    basket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    updateQuantity,
    finalizeBasket,
  };

  return (
    <BasketContext.Provider value={myContext}>
      {children}
    </BasketContext.Provider>
  );
};

export { BasketContext, BasketContextProvider };
