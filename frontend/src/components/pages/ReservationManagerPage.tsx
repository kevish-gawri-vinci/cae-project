import { useContext, useEffect, useState } from 'react';
import {
  Box,
  Container,
  List,
  ListItemAvatar,
  ListItemText,
  Typography,
  Avatar,
  Chip,
  Divider,
  Paper,
  Button,
  ListItemButton,
  Skeleton,
  Stack,
  FormControl,
  TextField,
  Checkbox,
} from '@mui/material';
import {
  Receipt,
  ShoppingBasket,
  ErrorOutline,
  Pending,
} from '@mui/icons-material';
import { ReservationContext } from '../../contexts/ReservationContext';
import { UserContext } from '../../contexts/UserContext';
import ProductModalReservation from '../Products/ProductModalReservation';
import { ReservationBatch } from '../../types/reservationTypes';
import { UserContextType } from '../../types/types';
import { AlertContext } from '../../contexts/AlertContext';

export const ReservatiosManagerPage = () => {
  const { authenticatedUser, isReady } =
    useContext<UserContextType>(UserContext);
  const { getReservations, retrieveReservation, abandonReservation } =
    useContext(ReservationContext);
  const { showSuccessMessage } = useContext(AlertContext);

  const [selectedReservation, setSelectedReservation] =
    useState<ReservationBatch | null>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [reservations, setReservations] = useState<ReservationBatch[]>([]);
  const [recrievingId, setRecrievingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showTodayOnly, setShowTodayOnly] = useState<boolean>(false);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const loadData = async () => {
      if (!isReady) return;

      setLoading(true);
      setError('');

      try {
        if (!authenticatedUser) {
          throw new Error(
            'Vous devez être connecté pour voir vos réservations',
          );
        }

        const data = await getReservations();
        const sortedReservations = [...data].sort(
          (a, b) =>
            new Date(b.retrievalDate).getTime() -
            new Date(a.retrievalDate).getTime(),
        );

        setReservations(sortedReservations);
      } catch (err) {
        console.error('Erreur:', err);
        setError(
          err instanceof Error ? err.message : 'Une erreur est survenue',
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isReady, authenticatedUser, getReservations]);

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch = reservation.firstName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (!showTodayOnly) {
      return matchesSearch;
    }
    return matchesSearch && reservation.retrievalDate === today;
  });

  const handleTodayFilterChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setShowTodayOnly(event.target.checked);
  };

  const handleAbandonReservation = async () => {
    let successCount = 0;
    let errorCount = 0;
    try {
      const todayReservations = reservations.filter(
        (res) => res.retrievalDate === today,
      );

      for (const res of todayReservations) {
        try {
          await abandonReservation(res.id, res.version);
          setReservations((prev) => prev.filter((r) => r.id !== res.id));
          successCount++;
        } catch (err) {
          errorCount++;
        }
      }
      showSuccessMessage(
        `${successCount} réservations du jour abandonnées avec succès`,
      );
    } catch (err) {
      setError(
        `${errorCount}erreur(s) lors de l'abandon des réservations du jour`,
      );
    }
  };

  const handleOpen = (reservation: ReservationBatch) => {
    setSelectedReservation(reservation);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedReservation(null);
  };

  const handleRecrieveReservation = async (
    reservationId: number,
    version: number | undefined,
  ) => {
    try {
      setRecrievingId(reservationId);
      await retrieveReservation(reservationId, version);
      setReservations((prev) => prev.filter((res) => res.id !== reservationId));
      showSuccessMessage('La réservation a bien été recupérée par le client');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la recuperation de la réservation',
      );
    } finally {
      setRecrievingId(null);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Skeleton
          variant="rectangular"
          width="100%"
          height={56}
          sx={{ mb: 2 }}
        />
        {[...Array(5)].map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            width="100%"
            height={72}
            sx={{ mb: 1, borderRadius: 1 }}
          />
        ))}
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          <ErrorOutline color="error" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h6" color="error" gutterBottom>
            Erreur de chargement
          </Typography>
          <Typography>{error}</Typography>
        </Paper>
      </Container>
    );
  }

  if (reservations.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          <ShoppingBasket color="disabled" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Aucune réservation trouvée
          </Typography>
          <Typography color="text.secondary" paragraph>
            Vous n'avez pas encore effectué de réservation.
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <Receipt sx={{ mr: 2, color: 'primary.main' }} />
          Réservations
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAbandonReservation}
            data-testid="reset-reservation"
          >
            abandonner toutes les réservations du jour
          </Button>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Checkbox
            checked={showTodayOnly}
            onChange={handleTodayFilterChange}
            color="primary"
          />
          <Typography variant="body2" color="text.secondary">
            réservations du jour
          </Typography>
          <FormControl variant="outlined" size="small" sx={{ minWidth: 180 }}>
            <TextField
              label="Rechercher par prénom"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ minWidth: 180 }}
            />
          </FormControl>
        </Box>
      </Box>

      <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <List disablePadding>
          {filteredReservations.map((reservation, index) => {
            return (
              <Box key={reservation.id}>
                <ListItemButton
                  onClick={() => handleOpen(reservation)}
                  data-testid="reservation-skeleton"
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'action.hover',
                      transform: 'translateX(4px)',
                      '& .MuiAvatar-root': {
                        backgroundColor: 'primary.main',
                        color: 'primary.contrastText',
                      },
                    },
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                      }}
                    >
                      {reservation.lastName.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 1,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="medium">
                          Commande #{reservation.id} {reservation.firstName}{' '}
                          {reservation.lastName}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip
                            label="En attente"
                            size="small"
                            color="primary"
                            icon={<Pending fontSize="small" />}
                            sx={{ textTransform: 'capitalize' }}
                          />

                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            data-testid="recrieve-reservation"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRecrieveReservation(
                                reservation.id,
                                reservation.version,
                              );
                            }}
                            disabled={recrievingId === reservation.id}
                          >
                            Marquer comme récupérée
                          </Button>
                        </Stack>
                      </Box>
                    }
                    secondary={
                      <Box component="span">
                        <Typography
                          variant="body2"
                          component="span"
                          display="block"
                        >
                          {new Date(
                            reservation.retrievalDate,
                          ).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </Typography>
                        <Typography
                          variant="body2"
                          component="span"
                          display="block"
                          color="secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Total: {reservation.totalPrice.toFixed(2)} €
                        </Typography>
                      </Box>
                    }
                    sx={{ my: 1 }}
                  />
                </ListItemButton>
                {index < filteredReservations.length - 1 && (
                  <Divider variant="inset" />
                )}
              </Box>
            );
          })}
        </List>
      </Paper>
      {selectedReservation && (
        <ProductModalReservation
          open={modalOpen}
          onClose={handleClose}
          reservation={selectedReservation}
        />
      )}
    </Container>
  );
};

export default ReservatiosManagerPage;
