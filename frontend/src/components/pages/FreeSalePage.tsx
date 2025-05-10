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
  // Remplacer cette partie avec un vrai appel API plus tard
  const response = await fetch('/api/batches/available');
  return await response.json();
};

const updateBatchStock = async (
  id: number,
  quantity: number,
  reason: string,
) => {
  // À remplacer par l'appel réel à l'API
  return fetch(`/api/batches/${id}/sell-free`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity, reason }),
  });
};

const FreeSalePage = () => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [formState, setFormState] = useState<
    Record<number, { quantity: string; reason: string }>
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

  const handleInputChange = (
    id: number,
    field: 'quantity' | 'reason',
    value: string,
  ) => {
    setFormState((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (id: number) => {
    const entry = formState[id];
    if (!entry || !entry.quantity || !entry.reason) {
      setError('Veuillez remplir tous les champs pour la vente libre');
      return;
    }
    try {
      await updateBatchStock(id, parseInt(entry.quantity), entry.reason);
      setSuccessMessage('Vente libre enregistrée avec succès');
      setFormState((prev) => ({ ...prev, [id]: { quantity: '', reason: '' } }));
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
                onChange={(e) =>
                  handleInputChange(batch.id, 'quantity', e.target.value)
                }
              />
              <TextField
                label="Motif de la vente"
                fullWidth
                value={formState[batch.id]?.reason || ''}
                onChange={(e) =>
                  handleInputChange(batch.id, 'reason', e.target.value)
                }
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
