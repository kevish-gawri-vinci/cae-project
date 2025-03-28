import React, { useContext, useState } from 'react';
import { BasketContext } from '../../contexts/BasketContext';
import { Container, Typography, Button } from '@mui/material';
import OneProduit from '../BookProduit/OneProduit';
import { useNavigate } from 'react-router-dom';
import { getAuthenticatedUser } from '../../utils/session';
import { booking } from '../../models/BookingModel';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { fr } from 'date-fns/locale';

const BookingPage: React.FC = () => {
  const { basket, clearBasket, verifyDate } = useContext(BasketContext);
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState<Date | null>(null);

  const verifieReservationDate = () => {
    if (!pickupDate) {
      alert('Veuillez sélectionner une date valide.');
      return false;
    }
    const date = new Date(pickupDate);
    const dayOfWeek = date.getDay();

    if (dayOfWeek !== 2 && dayOfWeek !== 4) {
      alert('La date de réservation doit être un mardi ou un jeudi.');
      setPickupDate(null);
      return false;
    } else if (date.getTime() < Date.now()) {
      alert('La date de réservation doit être dans le futur.');
      setPickupDate(null);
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
          //

            {/*
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={fr}
            >
              <DatePicker
                label="Date de récupération"
                value={pickupDate || undefined}
                onChange={(newValue: Date | null) => setPickupDate(newValue)}
                disablePast
                slotProps={{
                  textField: {
                    fullWidth: true,
                    sx: { marginTop: 2 },
                  },
                }}
              />
            </LocalizationProvider>
            */}
            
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
  }
};

export default BookingPage;
