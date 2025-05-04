import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { Batch, BatchContextType } from '../../types/batchTypes';
import { useContext, useState, useEffect } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Typography,
} from '@mui/material';
import ProductCardManager from '../Products/ProductCardManager';
import { AlertContext } from '../../contexts/AlertContext';

const ReceptionBatchPage = () => {
  const { isReady, authenticatedUser } =
    useContext<UserContextType>(UserContext);
  const { getAcceptedBatches, deliveredBatch } =
    useContext<BatchContextType>(BatchContext);
  const { showSuccessMessage } = useContext(AlertContext);

  const [batches, setBatches] = useState<Batch[]>([]);
  const [error, setError] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);

  const handleRemoveBatch = (id: number) => {
    setBatches((prevBatches) => prevBatches.filter((batch) => batch.id !== id));
  };

  const handleDeliverBatch = async (id: number)  => {
    try {
      await deliveredBatch(id);
      const productName = batches.find((b) => b.id == id)?.name;
      showSuccessMessage(
        productName
          ? `Lot de ${productName} livré avec succès !`
          : 'Lot livré avec succès !',
      );
    } catch (error) {
      console.error('Error delivering batch:', error);
      setError((prev) => ({
        ...prev,
        [id]: 'Erreur lors de la livraison du lot. Veuillez réessayer.',
      }));
    }
  };

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;
    const fetchBatches = async () => {
      const allBatches = await getAcceptedBatches();
      if (allBatches) {
        setBatches(allBatches);
      }
    };
    fetchBatches();
  }, [isReady, getAcceptedBatches]);

  if (
    authenticatedUser?.role !== 'manager' &&
    authenticatedUser?.role !== 'volunteer'
  ) {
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
        <h1>Acces refucer</h1>
      </Container>
    );
  }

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
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {batches.map((batch) => (
        <Box
          key={batch.id}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 4,
            p: 2,
            borderRadius: 2,
          }}
        >
          <Box sx={{ flex: 1, border: '1px solid #ddd' }}>
            <ProductCardManager batch={batch} />
          </Box>
          <Box
            sx={{
              minWidth: '200px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              height: '100%',
              gap: 1,
            }}
          >
            <Button
              variant="contained"
              color="success"
              onClick={() => {
                handleDeliverBatch(batch.id);
                handleRemoveBatch(batch.id);
              }}
            >
              Confirmer la livraison
            </Button>
          </Box>

          <Box>
            {error[batch.id] && (
              <Typography color="error" fontSize={12}>
                {error[batch.id]}
              </Typography>
            )}
          </Box>
        </Box>
      ))}
    </Container>
  );
};
export default ReceptionBatchPage;
