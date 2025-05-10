// FreeSaleBasketContext.tsx
import { createContext, useState, ReactNode, useContext } from 'react';
import { Batch } from '../types/batchTypes';

export type FreeSaleBasketItem = {
  batch: Batch;
  quantity: number;
};

export type FreeSaleBasketContextType = {
  basket: FreeSaleBasketItem[];
  addToBasket: (batch: Batch, quantity: number) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
};

const defaultContext: FreeSaleBasketContextType = {
  basket: [],
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
};

export const FreeSaleBasketContext =
  createContext<FreeSaleBasketContextType>(defaultContext);

export const FreeSaleBasketProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [basket, setBasket] = useState<FreeSaleBasketItem[]>([]);

  const addToBasket = (batch: Batch, quantity: number) => {
    setBasket((prev) => {
      const existing = prev.find((item) => item.batch.id === batch.id);
      if (existing) {
        return prev.map((item) =>
          item.batch.id === batch.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { batch, quantity }];
    });
  };

  const removeFromBasket = (id: number) => {
    setBasket((prev) => prev.filter((item) => item.batch.id !== id));
  };

  const clearBasket = () => {
    setBasket([]);
  };

  return (
    <FreeSaleBasketContext.Provider
      value={{ basket, addToBasket, removeFromBasket, clearBasket }}
    >
      {children}
    </FreeSaleBasketContext.Provider>
  );
};

export const useFreeSaleBasket = () => useContext(FreeSaleBasketContext);
