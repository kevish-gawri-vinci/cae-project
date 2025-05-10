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
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Batch } from '../../types/batchTypes';

const fetchAvailableBatches = async (): Promise<Batch[]> => {
  const response = await fetch('/api/batches/available');
  const data = await response.json();
  console.log("Réponse de l'API /batches/available :", data);
  if (!Array.isArray(data)) {
    throw new Error('La réponse du serveur est invalide.');
  }
  return data;
};

const updateBatchStock = async (id: number, quantity: number) => {
  return fetch(`/api/batches/${id}/sell-free`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
};

const FreeSalePage = () => {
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
        const data = await fetchAvailableBatches();
        setBatches(data);
      } catch (e) {
        setError('Erreur lors du chargement des lots disponibles');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
        <Card key={batch.id} sx={{ my: 2 }}>
          <CardContent>
            <Typography variant="h6">{batch.name}</Typography>
            <Typography>Stock actuel : {batch.stock}</Typography>
            <Stack direction="row" spacing={2} mt={2}>
              <TextField
                label="Quantité vendue"
                type="number"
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
