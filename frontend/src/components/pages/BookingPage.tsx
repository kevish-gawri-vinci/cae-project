import React, { useState, useContext, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  CircularProgress,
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

  
const BookingPage: React.FC = () => {
  const { basket, clearBasket, finalizeBasket } =
    useContext<BasketContextType>(BasketContext);
  const navigate = useNavigate();
  const getNextTuesdayOrThursday = (): Dayjs => {
    const today = dayjs();
    let nextDate = today;
    
    while (true) {
      nextDate = nextDate.add(1, 'day');
      const dayOfWeek = nextDate.day();
      if (dayOfWeek === 2 || dayOfWeek === 4) {
        return nextDate.startOf('day');
      }
    }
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
    return (dayOfWeek !== 2 && dayOfWeek !== 4) || date.isBefore(dayjs(), 'day');
  };

  const handleDateChange = (newValue: Dayjs | null) => {
    setPickupDate(newValue || defaultDate);
  };

  const handleConfirmReservation = async () => {
    if (!basket) {
      alert('Le panier est vide');
      return;
    }
    const reservation: Reservation = {
      products: basket.map((basketBatch) => ({
        id: basketBatch.batch.id.toString(),
        quantity: basketBatch.quantity.toString(),
      })),
      retrievalDate: pickupDate.format('YYYY-MM-DD'),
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
              minDate={defaultDate}
              format="YYYY-MM-DD"
              shouldDisableDate={shouldDisableDate}
              sx={{ marginTop: 2, width: 150 }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  inputProps: { 'data-testid': 'date-picker' },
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
        </>
      )}
    </Container>
    </LocalizationProvider>
  );
};

export default BookingPage;
