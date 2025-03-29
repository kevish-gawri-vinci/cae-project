import { getAuthenticatedUser } from "../utils/session";

export const getMyBatchesSoldOut = async () => {
    const user = getAuthenticatedUser();
    const apiUrl = "http://localhost:3000/batches";
    
    try {
        const response = await fetch(`${apiUrl}/past`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.token}`,
        },
        });
    
        if (!response.ok) throw new Error(await response.text());
    
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération des lots:", error);
        throw error;
    }
   };

export const getMyBatchesAvalable = async () => {
    const user = getAuthenticatedUser();
    const apiUrl = "http://localhost:3000/batches";
    
    try {
        const response = await fetch(`${apiUrl}/active`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.token}`,
        },
        });
    
        if (!response.ok) throw new Error(await response.text());
    
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération du lot:", error);
        throw error;
    }
};