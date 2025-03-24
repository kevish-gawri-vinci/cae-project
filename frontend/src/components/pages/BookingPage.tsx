import React, { useContext, useState } from 'react';
import { BasketContext } from '../../contexts/BasketContext';
import { Container, Typography, Button, TextField } from '@mui/material';
import OneProduit from '../BookProduit/OneProduit';
import { useNavigate } from 'react-router-dom';

const BookingPage: React.FC = () => {
    const { basket, clearBasket, verifyDate } = useContext(BasketContext);
    const navigate = useNavigate();
    const [pickupDate, setPickupDate] = useState<string>('');


    const handleConfirmReservation = () => {
        if (!pickupDate) {
            alert('Veuillez sélectionner une date de récupération.');
            return;
        }
        // Ici, tu pourrais envoyer les informations à ton backend si besoin
        console.log('Commande confirmée pour le', pickupDate);
        basket.date = new Date(pickupDate);
        if (!verifyDate(basket)) return;
        clearBasket(); // Vide le panier après la réservation
        navigate('/'); // Redirige vers la page d'accueil
    };

    return (
        <Container sx={{ marginTop: 4 }}>
            <Typography variant="h4" gutterBottom>Résumé de votre réservation</Typography>

            {basket.basket.length === 0 ? (
                <Typography variant="body1">Votre panier est vide.</Typography>
            ) : (
                basket.basket.map((batch) => <OneProduit key={batch.id} batch={batch} />)
            )}

            {basket.basket.length > 0 && (
                <>
                    <TextField
                        label="Date de récupération"
                        type="date"
                        fullWidth
                        sx={{ marginTop: 2 }}
                        slotProps={{ inputLabel: { shrink: true } }}
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                    />

                    <Button 
                        variant="contained" 
                        color="primary" 
                        sx={{ marginTop: 2 }} 
                        onClick={handleConfirmReservation}
                    >
                        Confirmer la réservation
                    </Button>
                </>
            )}
        </Container>
    );
};

export default BookingPage;
