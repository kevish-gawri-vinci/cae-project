import { BasketBatch, Batch } from '../types/basketTypes';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface BasketState {
  basket: BasketBatch[];
  addToBasket: (batch: Batch) => void;
  removeFromBasket: (id: number) => void;
  clearBasket: () => void;
  updateQuantity: (id: number, quantity: number) => void;
}

const useBasketStore = create<BasketState>()(
  persist(
    (set) => ({
      basket: [],
      addToBasket: (newBatch) =>
        set((state) => {
          const exists = state.basket.some(
            (basketBatch) => basketBatch.batch.id === newBatch.id,
          );
          if (exists) {
            alert('Ce produit est déjà dans le panier !');
            return state;
          }
          return {
            basket: [...state.basket, { batch: newBatch, quantity: 1 }],
          };
        }),

      removeFromBasket: (id: number) =>
        set((state) => ({
          basket: state.basket.filter(
            (basketBatch) => basketBatch.batch.id !== id,
          ),
        })),

      clearBasket: () => set({ basket: [] }),

      updateQuantity: (id: number, quantity: number) =>
        set((state) => {
          const updatedBasket = state.basket.map((basketBatch) => {
            if (basketBatch.batch.id === id) {
              return { ...basketBatch, quantity };
            }
            return basketBatch;
          });
          return { basket: updatedBasket };
        }),
    }),
    {
      name: 'basket-storage', // Sauvegarde dans localStorage
    },
  ),
);

export { useBasketStore };
