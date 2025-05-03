import {
  Box,
  Divider,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Cancel, CheckCircle, Pending } from '@mui/icons-material';
import EventBusyOutlinedIcon from '@mui/icons-material/EventBusyOutlined';
import {
  ReservationBatch,
  ProductReservation,
} from '../../types/reservationTypes';
import { useContext, useEffect, useState } from 'react';
import { ReservationContext } from '../../contexts/ReservationContext';

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '95%', md: '80%' },
  maxWidth: 800,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: { xs: 2, md: 4 },
  borderRadius: 2,
  maxHeight: '80vh',
  overflowY: 'auto',
};

interface ProductModalProps {
  reservation: ReservationBatch | null;
  open: boolean;
  onClose: () => void;
}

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

const ProductModalReservation: React.FC<ProductModalProps> = ({
  reservation,
  open,
  onClose,
}) => {
  const { getReservationInfo } = useContext(ReservationContext);
  const [reservationInfo, setReservationInfo] = useState<ProductReservation[]>(
    [],
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchReservationInfo = async () => {
      if (!reservation?.id) return;

      try {
        setLoading(true);
        setError('');
        const info = await getReservationInfo(reservation.id);
        setReservationInfo(info);
      } catch (error) {
        console.error('Error fetching reservation info:', error);
        setError(
          "Une erreur s'est produite lors de la récupération des détails de la commande.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (open) {
      fetchReservationInfo();
    }
  }, [reservation?.id, getReservationInfo, open]);

  if (!reservation) return null;

  const statusConfig = getStatusConfig(reservation.status);

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="reservation-modal-title"
      aria-describedby="reservation-modal-description"
    >
      <Box sx={modalStyle}>
        <Typography
          id="reservation-modal-title"
          variant="h5"
          component="h2"
          gutterBottom
        >
          Détails de la commande #{reservation.id}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            mb: 3,
          }}
        >
          <Chip
            label={statusConfig.label}
            color={statusConfig.color}
            icon={statusConfig.icon}
            sx={{ textTransform: 'capitalize' }}
          />
          <Typography>
            <strong>Date de retrait:</strong>{' '}
            {new Date(reservation.retrievalDate).toLocaleDateString('fr-FR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <>
            <TableContainer component={Paper}>
              <Table size="small" aria-label="Détails des produits">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    <TableCell>
                      <strong>Produit</strong>
                    </TableCell>
                    <TableCell align="right">
                      <strong>Quantité</strong>
                    </TableCell>
                    <TableCell align="right">
                      <strong>Prix unitaire</strong>
                    </TableCell>
                    <TableCell align="right">
                      <strong>Total</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reservationInfo.map((prod, i) => (
                    <TableRow key={`${i}`} hover>
                      <TableCell>{prod.productName}</TableCell>
                      <TableCell align="right">
                        {prod.quantity} {prod.unit}
                      </TableCell>
                      <TableCell align="right">
                        {prod.unitPrice.toFixed(2)} €
                      </TableCell>
                      <TableCell align="right">
                        {prod.linePrice.toFixed(2)} €
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                mt: 3,
                p: 2,
                backgroundColor: 'grey.50',
                borderRadius: 1,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Total: {reservation.totalPrice.toFixed(2)} €
              </Typography>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
};

export default ProductModalReservation;
