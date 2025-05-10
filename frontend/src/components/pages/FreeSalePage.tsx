// FreeSalePage.tsx
import {
  Container,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Card,
  CardContent,
  Stack,
  Alert,
  CardMedia,
  Grid,
  Collapse,
} from '@mui/material';
import { useEffect, useState, useContext } from 'react';
import { Batch } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType } from '../../types/batchTypes';
import { useFreeSaleBasket } from '../../contexts/FreeSaleBasketContext';
import FreeSaleBasketPop from '../FreeSale/FreeSaleBasketPop';

const FreeSalePage = () => {
  const { getAllbatches } = useContext<BatchContextType>(BatchContext);
  const { addToBasket, clearBasket, basket } = useFreeSaleBasket();

  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [formState, setFormState] = useState<
    Record<number, { quantity: string }>
  >({});
  const [expandedBatchId, setExpandedBatchId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllbatches();
        setBatches(data);
      } catch (e) {
        setError('Erreur lors du chargement des lots disponibles');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getAllbatches]);

  const handleInputChange = (id: number, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [id]: {
        quantity: value,
      },
    }));
  };

  const handleAddToBasket = (batch: Batch) => {
    const quantity = parseInt(formState[batch.id]?.quantity || '0');
    if (quantity <= 0) {
      setError('Veuillez entrer une quantité positive');
      return;
    }
    try {
      addToBasket(batch, quantity);
      setFormState((prev) => ({ ...prev, [batch.id]: { quantity: '' } }));
      setExpandedBatchId(null);
      setSuccessMessage(`${batch.name} ajouté au panier.`);
    } catch (e) {
      setError('Ce produit est déjà dans le panier.');
    }
  };

  const handleCardClick = (id: number) => {
    setExpandedBatchId((prev) => (prev === id ? null : id));
    setError('');
    setSuccessMessage('');
  };

  const handleConfirmBasket = async () => {
    console.log('Confirmer la vente libre avec :', basket);
    clearBasket();
    window.location.reload();
  };

  if (loading) {
    return (
      <Container sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 10 }}>
      <Typography variant="h4" gutterBottom>
        Vente libre
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      <Grid container spacing={2}>
        {batches.map((batch) => (
          <Grid item xs={12} sm={6} key={batch.id}>
            <Card
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                p: 2,
                cursor: 'pointer',
              }}
              onClick={() => handleCardClick(batch.id)}
            >
              {batch.photoUrl && (
                <CardMedia
                  component="img"
                  sx={{
                    height: 120,
                    width: 120,
                    objectFit: 'cover',
                    borderRadius: 2,
                    mr: 2,
                  }}
                  image={batch.photoUrl}
                  alt={batch.name}
                />
              )}
              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {batch.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Prix unitaire : {batch.unitPrice.toFixed(2)} €
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  Stock actuel : <strong>{batch.availableQuantity}</strong>
                </Typography>
                <Collapse in={expandedBatchId === batch.id} unmountOnExit>
                  <Stack direction="row" spacing={2}>
                    <TextField
                      label="Quantité vendue"
                      type="number"
                      inputProps={{ min: 1 }}
                      value={formState[batch.id]?.quantity || ''}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) =>
                        handleInputChange(batch.id, e.target.value)
                      }
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToBasket(batch);
                      }}
                    >
                      Ajouter
                    </Button>
                  </Stack>
                </Collapse>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <FreeSaleBasketPop onConfirm={handleConfirmBasket} />
    </Container>
  );
};

export default FreeSalePage;
