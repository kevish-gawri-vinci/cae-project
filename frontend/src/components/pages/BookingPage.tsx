import React, { useState, useContext, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  TextField,
  CircularProgress,
} from '@mui/material';
import OneProduit from '../BookProduit/OneProduit';
import { useNavigate } from 'react-router-dom';
import { Reservation } from '../../types/basketTypes';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { BasketContextType } from '../../types/basketTypes.ts';
import { formatDate } from 'date-fns';

const BookingPage: React.FC = () => {
  const { basket, clearBasket, finalizeBasket } =
    useContext<BasketContextType>(BasketContext);
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState<string>('');
  const { authenticatedUser, isReady } =
    useContext<UserContextType>(UserContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  const verifieReservationDate = () => {
    if (!pickupDate) {
      alert('Veuillez sélectionner une date valide.');
      return false;
    }
    const date = new Date(pickupDate);
    const dayOfWeek = date.getDay();

    if (dayOfWeek != 2 && dayOfWeek != 4) {
      alert('La date de réservation doit être un mardi ou jeudi.');
      setPickupDate('');
      return false;
    } else if (date.getTime() < Date.now()) {
      alert('La date de réservation doit être dans le futur.');
      setPickupDate('');
      return false;
    }
    return true;
  };

  const handleConfirmReservation = async () => {
    if (!verifieReservationDate()) {
      return;
    }
    if (!basket) {
      alert('Le panier est vide');
      return;
    }
    const reservation: Reservation = {
      products: basket.map((basketBatch) => ({
        id: basketBatch.batch.id.toString(),
        quantity: basketBatch.quantity.toString(),
      })),
      retrievalDate: pickupDate,
    };
    console.log(reservation);
    if (!authenticatedUser?.token) {
      alert('Une erreur est survenue. Veuillez vous reconnecter.');
      navigate('/login');
      return;
    }
    await finalizeBasket(reservation);
    clearBasket();
    navigate('/');
  };
  if (loading) {
    return (
      <Container
        maxWidth="sm"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '300px',
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Résumé de votre réservation
      </Typography>

      {basket && basket.length === 0 ? (
        <Typography variant="body1">Votre panier est vide.</Typography>
      ) : (
        basket?.map((basketBatch) => (
          <OneProduit key={basketBatch.batch.id} batch={basketBatch.batch} />
        ))
      )}

      {basket && basket.length > 0 && (
        <>
          <TextField
            label="Date de récupération"
            type="date"
            data-testid="date-picker"
            fullWidth
            sx={{ marginTop: 2, width: 150 }}
            InputLabelProps={{ shrink: true }}
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            onBlur={verifieReservationDate}
            inputProps={{
              min: formatDate(new Date(), 'yyyy-MM-dd'),
            }}
          />

          <Button
            variant="contained"
            color="primary"
            data-testid="book-product"
            sx={{ marginTop: 2, display: 'block' }}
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
