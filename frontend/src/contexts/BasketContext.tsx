import { createContext, useState, ReactNode, useEffect } from 'react';

import { Batch, BasketContextType, Basket,  } from '../types';

import { storeBasket, getBasket, clearBasket as clearBasketStorage } from '../utils/basket';
import {booking} from '../models/BookingModel';

const defaultBasketContext: BasketContextType = {
  basket: {
      basket: [],
      date: new Date()
  },
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
    verifyDate: () => true,
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
    const [basket, setBasket] = useState<Basket>({ basket: getBasket(), date: new Date() });
    
    useEffect(() => {
        storeBasket(basket.basket);
    }, [basket]);
    
    const addToBasket = (newBatch: Batch) => {
        setBasket({ basket: [...basket.basket, newBatch], date: new Date() });
    };
    
    const removeFromBasket = (id: number) => {
        setBasket({ 
            basket: basket.basket.filter((product: Batch) => product.id !== id), 
            date: new Date(), 
        });
    };
    
    const clearBasket = () => {
        booking(basket);
        setBasket({ basket: [], date: new Date()});
        clearBasketStorage();
    };

    const getEarliestDisponibilityDate = (basket: Basket): Date | null => {
        if (basket.basket.length === 0) return null;
      
        return basket.basket.reduce((earliestDate, batch) =>
          batch.disponibilityDate < earliestDate ? batch.disponibilityDate : earliestDate
        , basket.basket[0].disponibilityDate);
      };
      

    const verifyDate = (basket: Basket) => {
        const recentDate = getEarliestDisponibilityDate(basket);
        if (!recentDate) return true;
        if (recentDate.getTime() < basket.date.getTime()) {
          alert('La date de réservation est antérieure à la date de disponibilité du produit.');
          return false;    
        } 
        return true;
        
    }

    const myContext: BasketContextType = {
        basket,
        addToBasket,
        removeFromBasket,
        clearBasket,
        verifyDate,
    };
    
    return (
        <BasketContext.Provider value={myContext}>
            {children}
        </BasketContext.Provider>
    );
    };

    export { BasketContext, BasketContextProvider };