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
} from '@mui/material';
import { useEffect, useState, useContext } from 'react';
import { Batch } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType } from '../../types/batchTypes';

const updateBatchStock = async (id: number, quantity: number) => {
  return fetch(`/api/batches/${id}/sell-free`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
};

const FreeSalePage = () => {
  const { getAllbatches } = useContext<BatchContextType>(BatchContext);

  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [formState, setFormState] = useState<
    Record<number, { quantity: string }>
  >({});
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

  const handleSubmit = async (id: number) => {
    const entry = formState[id];
    if (!entry || !entry.quantity) {
      setError('Veuillez spécifier une quantité');
      return;
    }
    if (!entry || !entry.quantity || parseInt(entry.quantity) <= 0) {
      setError('Veuillez entrer une quantité positive');
      return;
    }
    try {
      await updateBatchStock(id, parseInt(entry.quantity));
      setSuccessMessage('Vente libre enregistrée avec succès');
      setFormState((prev) => ({ ...prev, [id]: { quantity: '' } }));
    } catch (e) {
      setError('Erreur lors de la mise à jour du stock');
    }
  };

  if (loading) {
    return (
      <Container sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Vente libre
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {successMessage && <Alert severity="success">{successMessage}</Alert>}

      {batches.map((batch) => (
        <Card
          key={batch.id}
          sx={{ my: 2, display: 'flex', alignItems: 'flex-start', p: 2 }}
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
            <Typography sx={{ mb: 1 }}>
              Stock actuel : <strong>{batch.availableQuantity}</strong>
            </Typography>
            <Stack direction="row" spacing={2}>
              <TextField
                label="Quantité vendue"
                type="number"
                inputProps={{ min: 1 }}
                value={formState[batch.id]?.quantity || ''}
                onChange={(e) => handleInputChange(batch.id, e.target.value)}
              />

              <Button
                variant="contained"
                color="primary"
                onClick={() => handleSubmit(batch.id)}
              >
                Valider
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default FreeSalePage;
