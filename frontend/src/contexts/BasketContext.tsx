import { createContext, useState, ReactNode, useEffect } from 'react';

import { Batch, BasketContextType, Basket, fetchBasket } from '../types';

import {
  storeBasket,
  getBasket,
  clearBasket as clearBasketStorage,
} from '../utils/basket';
import { booking } from '../models/BookingModel';

const defaultBasketContext: BasketContextType = {
  basket: {
    batchs: [],
    date: new Date(),
  },
  addToBasket: (batch: Batch) => {},
  removeFromBasket: (id: number) => {},
  clearBasket: () => {},
  verifyDate: (basket: Basket) => true,
  updateQuandtityReserved: (id: number, quantity: number) => {},
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
  const [basket, setBasket] = useState<Basket>({
    batchs: getBasket(),
    date: new Date(),
  });

  useEffect(() => {
    storeBasket(basket.batchs);
  }, [basket]);

  const addToBasket = (newBatch: Batch) => {
    setBasket((prevBasket) => {
      const exists = prevBasket.batchs.some(
        (batch) => batch.produit.id === newBatch.produit.id,
      );

      if (exists) {
        alert('Ce produit est déjà dans le panier !');
        return prevBasket;
      }

      return { batchs: [...prevBasket.batchs, newBatch], date: new Date() };
    });
  };

  const removeFromBasket = (id: number) => {
    setBasket({
      batchs: basket.batchs.filter((product: Batch) => product.id !== id),
      date: new Date(),
    });
  };

  const clearBasket = () => {
    if (basket.batchs.length === 0) return;

    const basketData: fetchBasket = {
      products: basket.batchs.map((batch) => ({
        id: batch.id,
        quantity: batch.quantityReserved,
      })),
      RetrievalDate: basket.date,
    };

    booking(basketData);

    setBasket({ batchs: [], date: new Date() });
    clearBasketStorage();
  };

  const getEarliestDisponibilityDate = (basket: Basket): Date | null => {
    if (basket.batchs.length === 0) return null;

    return basket.batchs.reduce(
      (earliestDate, batch) =>
        batch.disponibilityDate < earliestDate
          ? batch.disponibilityDate
          : earliestDate,
      basket.batchs[0].disponibilityDate,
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

  const updateQuandtityReserved = (id: number, quantity: number) => {
    setBasket((prevBasket) => ({
      ...prevBasket,
      batchs: prevBasket.batchs.map((batch) =>
        batch.id === id ? { ...batch, quantityReserved: quantity } : batch,
      ),
    }));
  };

  const myContext: BasketContextType = {
    basket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    verifyDate,
    updateQuandtityReserved,
  };

  return (
    <BasketContext.Provider value={myContext}>
      {children}
    </BasketContext.Provider>
  );
};

export { BasketContext, BasketContextProvider };
