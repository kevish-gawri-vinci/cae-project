import {
  createContext,
  useState,
  ReactNode,
  useEffect,
  useContext,
} from 'react';

import { Batch, BasketContextType, BasketBatch } from '../types/basketTypes';

import { UserContext } from './UserContext';

const defaultBasketContext: BasketContextType = {
  basket: [],
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
  updateQuantity: () => {},
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
  const { authenticatedUser } = useContext(UserContext);
  const [basket, setBasket] = useState<BasketBatch[]>(() => {
    const storedBasket = localStorage.getItem('basket');
    return authenticatedUser?.role === 'customer' && storedBasket
      ? JSON.parse(storedBasket)
      : [];
  });

  useEffect(() => {
    if (authenticatedUser && authenticatedUser.role === 'customer') {
      localStorage.setItem('basket', JSON.stringify(basket)); // Sauvegarde le panier uniquement si un utilisateur est connecté
    } else {
      localStorage.removeItem('basket'); // Supprime le panier si l'utilisateur se déconnecte
    }
  }, [basket, authenticatedUser]);

  const addToBasket = (newBatch: Batch) => {
    setBasket((prev) => {
      const exists = prev.some(
        (basketBatch) => basketBatch.batch.id === newBatch.id,
      );
      if (exists) {
        alert('Ce produit est déjà dans le panier !');
        return prev;
      }
      return [...prev, { batch: newBatch, quantity: 1 }];
    });
  };

  const removeFromBasket = (id: number) => {
    setBasket((prev) =>
      prev.filter((basketBatch) => basketBatch.batch.id !== id),
    );
  };

  const clearBasket = () => {
    setBasket([]);
    localStorage.removeItem('basket');
  };

  const updateQuantity = (id: number, quantity: number) => {
    setBasket((prev) =>
      prev.map((basketBatch) =>
        basketBatch.batch.id === id
          ? { ...basketBatch, quantity }
          : basketBatch,
      ),
    );
  };

  const myContext: BasketContextType = {
    basket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    updateQuantity,
  };

  return (
    <BasketContext.Provider value={myContext}>
      {children}
    </BasketContext.Provider>
  );
};

export { BasketContext, BasketContextProvider };
