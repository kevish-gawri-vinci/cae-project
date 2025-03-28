import React, { useContext, useState } from 'react';
import { BasketContext } from '../../contexts/BasketContext';
import { Container, Typography, Button, TextField } from '@mui/material';
import OneProduit from '../BookProduit/OneProduit';
import { useNavigate } from 'react-router-dom';
import { getAuthenticatedUser } from '../../utils/session';
import { booking } from '../../models/BookingModel';

const BookingPage: React.FC = () => {
  const { basket, clearBasket, verifyDate } = useContext(BasketContext);
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState<string>('');

  const verifieReservationDate = () => {
    if (!pickupDate) {
      alert('Veuillez sélectionner une date valide.');
      return false;
    }
    const date = new Date(pickupDate);
    const dayOfWeek = date.getDay();

    if (dayOfWeek !== 2 && dayOfWeek !== 4) {
      alert('La date de réservation doit être un mardi ou un jeudi.');
      setPickupDate('');
      return false;
    } else if (date.getTime() < Date.now()) {
      alert('La date de réservation doit être dans le futur.');
      setPickupDate('');
      return false;
    }
    return true;
  };

  const handleConfirmReservation = () => {
    if (!verifieReservationDate()) {
      alert('Veuillez sélectionner une date de récupération.');
      return;
    }
    if (!basket) {
      alert('Le panier est vide');
      return;
    }
    if (pickupDate) {
      basket.date = new Date(pickupDate);
    }
    if (!verifyDate(basket)) return;
    const reservation = {
      products: basket.batchs.map((basketBatch) => ({
        id: basketBatch.batch.id,
        quantity: basketBatch.quantity,
      })),
      RetrievalDate: basket.date,
    };
    console.log(reservation);
    booking(reservation);
    clearBasket();
    navigate('/');
  };

  if (!getAuthenticatedUser()) {
    return 'Vous devez être connecté pour accéder à cette page.';
  } else {
    return (
      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          Résumé de votre réservation
        </Typography>

        {basket && basket.batchs.length === 0 ? (
          <Typography variant="body1">Votre panier est vide.</Typography>
        ) : (
          basket?.batchs.map((basketBatch) => (
            <OneProduit key={basketBatch.batch.id} batch={basketBatch.batch} />
          ))
        )}

        {basket && basket.batchs.length > 0 && (
          <>
            <TextField
            label="Date de récupération"
            type="date"
            fullWidth
            sx={{ marginTop: 2, width: 150 }}
            slotProps={{ inputLabel: { shrink: true } }}
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            onBlur={verifieReservationDate}
          />
            
            <Button
              variant="contained"
              color="primary"
              sx={{ marginTop: 2 , display: 'block'}}
              onClick={handleConfirmReservation}
            >
              Confirmer la réservation
            </Button>
          </>
        )}
      </Container>
    );
  }
};

export default BookingPage;
