import React, { useState, useContext, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import OneProduit from '../BookProduit/OneProduit';
import { useNavigate } from 'react-router-dom';
import { Reservation } from '../../types/basketTypes';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { BasketContextType } from '../../types/basketTypes.ts';
import { AlertContext } from '../../contexts/AlertContext.tsx';

const BookingPage: React.FC = () => {
  const { basket, clearBasket, finalizeBasket } =
    useContext<BasketContextType>(BasketContext);
  const { showSuccessMessage } = useContext(AlertContext);

  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const getNextTuesdayOrThursday = (): Dayjs => {
    const today = dayjs();
    let nextDate = today;
    let x = 0;
    while (x < 7) {
      nextDate = nextDate.add(1, 'day');
      const dayOfWeek = nextDate.day();
      if (dayOfWeek === 2 || dayOfWeek === 4) {
        return nextDate.startOf('day');
      }
      x++;
    }
    return today.startOf('day');
  };
  const defaultDate = getNextTuesdayOrThursday();
  const [pickupDate, setPickupDate] = useState<Dayjs>(defaultDate);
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

  const shouldDisableDate = (date: Dayjs) => {
    const dayOfWeek = date.day();
    return (
      (dayOfWeek !== 2 && dayOfWeek !== 4) || date.isBefore(dayjs(), 'day')
    );
  };

  const handleDateChange = (newValue: Dayjs | null) => {
    setPickupDate(newValue || defaultDate);
  };

  const handleConfirmReservation = async () => {
    if (!basket) {
      setErrorMessage('Le panier est vide');
      return;
    }
    setErrorMessage('');
    const reservation: Reservation = {
      products: basket.map((basketBatch) => ({
        id: basketBatch.batch.id.toString(),
        quantity: basketBatch.quantity.toString(),
      })),
      retrievalDate: pickupDate.format('YYYY-MM-DD'),
    };
    console.log(reservation);
    if (!authenticatedUser?.token) {
      setErrorMessage(
        'Une erreur est survenue. Vous allez être rediriger vers notre formulaire de connexion',
      );
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }
    try {
      await finalizeBasket(reservation);
      showSuccessMessage('Panier finalisé avec succès !');
      clearBasket();
      navigate('/');
    } catch (error) {
      setErrorMessage(
        'Une erreur est survenue lors de la finalisation de la réservation, veuillez reéssayer',
      );
    }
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
    <LocalizationProvider dateAdapter={AdapterDayjs}>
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
            <DatePicker
              label="Date de récupération"
              value={pickupDate}
              onChange={handleDateChange}
              name="retrievalDate"
              minDate={defaultDate}
              format="YYYY-MM-DD"
              shouldDisableDate={shouldDisableDate}
              sx={{ marginTop: 2, width: 150 }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  // inputProps: { 'data-testid': 'date-picker' },
                },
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
            {errorMessage.length == 0 ? (
              <></>
            ) : (
              <Alert severity="error">{errorMessage}</Alert>
            )}
          </>
        )}
      </Container>
    </LocalizationProvider>
  );
};

export default BookingPage;
