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
  Badge,
  CircularProgress,
  Stack,
  IconButton,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import {
  Receipt,
  ShoppingBasket,
  ErrorOutline,
  Cancel,
  CheckCircle,
  Pending,
  DeleteOutline,
  FilterList,
} from '@mui/icons-material';
import EventBusyOutlinedIcon from '@mui/icons-material/EventBusyOutlined';
import { ReservationContext } from '../../contexts/ReservationContext';
import { UserContext } from '../../contexts/UserContext';
import ProductModalReservation from '../Products/ProductModalReservation';
import { ReservationBatch } from '../../types/reservationTypes';
import { UserContextType } from '../../types/types';
import { AlertContext } from '../../contexts/AlertContext';

export const ReservationPage = () => {
  const { authenticatedUser, isReady } =
    useContext<UserContextType>(UserContext);
  const { getReservations, cancelReservation } = useContext(ReservationContext);
  const { showSuccessMessage } = useContext(AlertContext);

  const [selectedReservation, setSelectedReservation] =
    useState<ReservationBatch | null>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [reservations, setReservations] = useState<ReservationBatch[]>([]);
  const [cancelingId, setCancelingId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [reservationToCancel, setReservationToCancel] = useState<number | null>(
    null,
  );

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

  const handleFilterChange = (event: SelectChangeEvent) => {
    setStatusFilter(event.target.value);
  };

  const filteredReservations = reservations.filter((reservation) => {
    if (statusFilter === 'all') return true;
    return reservation.status.toLowerCase() === statusFilter.toLowerCase();
  });

  const handleOpen = (reservation: ReservationBatch) => {
    setSelectedReservation(reservation);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedReservation(null);
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleCancelReservation = async (reservationId: number) => {
    if (!authenticatedUser) return;

    try {
      setCancelingId(reservationId);
      await cancelReservation(reservationId);
      setReservations((prev) =>
        prev.map((res) =>
          res.id === reservationId ? { ...res, status: 'canceled' } : res,
        ),
      );
      showSuccessMessage('La réservation a bien été annulée');
    } catch (err) {
      console.error("Erreur lors de l'annulation:", err);
      setError(
        err instanceof Error ? err.message : "Erreur lors de l'annulation",
      );
    } finally {
      setCancelingId(null);
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case 'canceled':
        return {
          color: 'error' as const,
          icon: <Cancel fontSize="small" />,
          label: 'Annulée',
        };
      case 'abandoned':
        return {
          color: 'error' as const,
          icon: <EventBusyOutlinedIcon fontSize="small" />,
          label: 'Abandonnée',
        };
      case 'retrieved':
        return {
          color: 'warning' as const,
          icon: <CheckCircle fontSize="small" />,
          label: 'Récupérée',
        };
      case 'created':
      default:
        return {
          color: 'primary' as const,
          icon: <Pending fontSize="small" />,
          label: 'En attente',
        };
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
          <Typography paragraph>{error}</Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={() => window.location.reload()}
          >
            Réessayer
          </Button>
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
          Mes réservations
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Nouveau filtre par statut */}
          <FormControl variant="outlined" size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="status-filter-label">
              <FilterList fontSize="small" sx={{ mr: 1 }} />
              Filtrer par statut
            </InputLabel>
            <Select
              labelId="status-filter-label"
              value={statusFilter}
              onChange={handleFilterChange}
              label="Filtrer par statut"
            >
              <MenuItem value="all">Tous les statuts</MenuItem>
              <MenuItem value="created">En attente</MenuItem>
              <MenuItem value="abandoned">Abandonnée</MenuItem>
              <MenuItem value="retrieved">Récupérée</MenuItem>
              <MenuItem value="canceled">Annulée</MenuItem>
            </Select>
          </FormControl>

          {/* Badge existant - maintenant avec le compteur filtré */}
          <Badge
            badgeContent={filteredReservations.length}
            color="primary"
            sx={{
              '& .MuiBadge-badge': {
                fontSize: '1rem',
                height: 28,
                minWidth: 28,
              },
            }}
          />
        </Box>
      </Box>

      <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <List disablePadding>
          {filteredReservations.map((reservation, index) => {
            const statusConfig = getStatusConfig(reservation.status);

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
                        bgcolor: `${statusConfig.color}.light`,
                        color: `${statusConfig.color}.contrastText`,
                      }}
                    >
                      {statusConfig.icon}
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
                          Commande #{reservation.id}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip
                            label={statusConfig.label}
                            size="small"
                            color={statusConfig.color}
                            icon={statusConfig.icon}
                            sx={{ textTransform: 'capitalize' }}
                          />
                          {reservation.status === 'created' && (
                            <IconButton
                              edge="end"
                              aria-label="annuler"
                              data-testid="cancel-reservation"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReservationToCancel(reservation.id);
                                handleOpenDialog();
                              }}
                              disabled={cancelingId === reservation.id}
                              color="error"
                            >
                              {cancelingId === reservation.id ? (
                                <CircularProgress size={24} />
                              ) : (
                                <DeleteOutline />
                              )}
                            </IconButton>
                          )}
                        </Stack>
                      </Box>
                    }
                    secondary={
                      <Box component="span">
                        <Typography
                          variant="body2"
                          component="span"
                          display="block" /* Ajoutez display block */
                        >
                          {new Date(
                            reservation.retrievalDate,
                          ).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Typography>
                        <Typography
                          variant="body2"
                          component="span"
                          display="block" /* Ajoutez display block */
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
                {index < reservations.length - 1 && <Divider variant="inset" />}
              </Box>
            );
          })}
        </List>
      </Paper>
      <Dialog open={openDialog} onClose={() => {
        handleCloseDialog();
        setReservationToCancel(null);
      }
        }>
        <DialogTitle>{"Annulation d'une réservation"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="reservation-cancel-dialog-description">
            Êtes-vous sûr de vouloir annuler cette réservation ? Cette action
            est irréversible et vous ne pourrez pas récupérer la réservation une
            fois annulée.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenDialog(false);
              setReservationToCancel(null);             
            }}
            color="secondary"
          >
            Non, garder
          </Button>
          <Button
            onClick={() => {
              if (reservationToCancel) {
                handleCancelReservation(reservationToCancel);
              }
              setOpenDialog(false);
            }}
            color="error"
            disabled={cancelingId === reservationToCancel}
            startIcon={
              cancelingId === reservationToCancel ? (
                <CircularProgress size={20} />
              ) : (
                <DeleteOutline />
              )
            }
          >
            Oui, annuler
          </Button>
        </DialogActions>
      </Dialog>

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
