import { Basket } from "../types";
import {getAuthenticatedUser} from '../utils/session';


const apiBookingUrl = 'http://localhost:3000/booking';

export const booking = async (basket: Basket) => {
    try {
        const response = await fetch(`${apiBookingUrl}/booking`, {
        method: 'POST',
        body: JSON.stringify({ basket, user: getAuthenticatedUser() }),
        
        headers: { 'Content-Type': 'application/json' },
        });
    
        if (!response.ok) throw new Error(await response.text());
    } catch (error) {
        console.error('Erreur lors de la réservation:', error);
        throw error;
    }
    }