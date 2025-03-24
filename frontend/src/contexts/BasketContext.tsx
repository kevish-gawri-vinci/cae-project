import { createContext, useState, ReactNode, useEffect } from 'react';

import { Batch, BasketContextType, Basket,  } from '../types';

import { storeBasket, getBasket, clearBasket as clearBasketStorage } from '../utils/basket';

const defaultBasketContext: BasketContextType = {
  basket: { basket: [] },
  addToBasket: () => {},
  removeFromBasket: () => {},
  clearBasket: () => {},
};

const BasketContext = createContext<BasketContextType>(defaultBasketContext);

const BasketContextProvider = ({ children }: { children: ReactNode }) => {
    const [basket, setBasket] = useState<Basket>({ basket: getBasket() });
    
    useEffect(() => {
        storeBasket(basket.basket);
    }, [basket]);
    
    const addToBasket = (newBatch: Batch) => {
        setBasket({ basket: [...basket.basket, newBatch] });
    };
    
    const removeFromBasket = (id: number) => {
        setBasket({ basket: basket.basket.filter((product: Batch) => product.id !== id) });
    };
    
    const clearBasket = () => {
        setBasket({ basket: [] });
        clearBasketStorage();
    };

    const myContext: BasketContextType = {
        basket,
        addToBasket,
        removeFromBasket,
        clearBasket,
    };
    
    return (
        <BasketContext.Provider value={myContext}>
            {children}
        </BasketContext.Provider>
    );
    };

    export { BasketContext, BasketContextProvider };