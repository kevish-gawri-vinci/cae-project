import { createContext, useState, ReactNode, useEffect } from 'react';

import { Batch, BasketContextType, Basket } from '../types/basketTypes';

import {
  storeBasket,
  getBasket,
  clearBasket as clearBasketStorage,
} from '../utils/basket';

const defaultBasketContext: BasketContextType = {
  basket: {
    batchs: [],
    date: new Date(),
  },
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
  verifyDate: () => true,
  updateQuantity: () => {},
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
  const [basket, setBasket] = useState<Basket | null>(null);

  useEffect(() => {
    const storedBasket = getBasket();
    if (storedBasket.length > 0) {
      setBasket({ batchs: storedBasket, date: new Date() });
      return;
    }
  }, []);
  useEffect(() => {
    if (basket) {
      storeBasket(basket.batchs);
    }
  }, [basket]);

  const addToBasket = (newBatch: Batch) => {
    setBasket((prevBasket) => {
      if (!prevBasket) {
        const newBasket = {
          batchs: [{ batch: newBatch, quantity: 1 }],
          date: new Date(),
        };
        storeBasket(newBasket.batchs);
        return newBasket;
      }

      const exists = prevBasket.batchs.some(
        (basketbatch) => basketbatch.batch.id === newBatch.id,
      );

      if (exists) {
        alert('Ce produit est déjà dans le panier !');
        return prevBasket;
      }

      const newBasketBatch = {
        batch: newBatch,
        quantity: 1,
      };

      const updatedBasket = {
        batchs: [...prevBasket.batchs, newBasketBatch],
        date: new Date(),
      };
      storeBasket(updatedBasket.batchs);
      return updatedBasket;
    });
  };

  const removeFromBasket = (id: number) => {
    if (!basket) return;
    setBasket((prevBasket) => {
      if (!prevBasket) return null;
      return {
        batchs: prevBasket.batchs.filter(
          (basketBatch) => basketBatch.batch.id !== id,
        ),
        date: new Date(),
      };
    });
  };

  const clearBasket = () => {
    if (!basket || basket.batchs.length === 0) return;

    setBasket({ batchs: [], date: new Date() });
    clearBasketStorage();
  };

  const getEarliestDisponibilityDate = (basket: Basket): Date | null => {
    if (basket.batchs.length === 0) return null;

    return basket.batchs.reduce(
      (earliestDate, basketBatch) =>
        basketBatch.batch.disponibilityDate < earliestDate
          ? basketBatch.batch.disponibilityDate
          : earliestDate,
      basket.batchs[0].batch.disponibilityDate,
    );
  };

  const verifyDate = (basket: Basket) => {
    const recentDate = getEarliestDisponibilityDate(basket);
    if (!recentDate) return true;
    if (recentDate.getTime() < basket.date.getTime()) {
      alert(
        'La date de réservation est antérieure à la date de disponibilité du produit.',
      );
      return false;
    }
    return true;
  };

  const updateQuantity = (id: number, quantity: number) => {
    setBasket((prevBasket) => {
      if (!prevBasket) return null;
      return {
        ...prevBasket,
        batchs: prevBasket.batchs.map((basketBatch) =>
          basketBatch.batch.id === id
            ? { ...basketBatch, quantity: quantity }
            : basketBatch,
        ),
      };
    });
  };

  const myContext: BasketContextType = {
    basket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    verifyDate,
    updateQuantity,
  };

  return (
    <BasketContext.Provider value={myContext}>
      {children}
    </BasketContext.Provider>
  );
};

export { BasketContext, BasketContextProvider };
