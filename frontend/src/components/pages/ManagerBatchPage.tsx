import { Batch, BatchContextType } from '../../types/batchTypes';
import {
  Box,
  Button,
  CircularProgress,
  Container,
  TextareaAutosize,
  Typography,
} from '@mui/material';
import ProductCardManager from '../Products/ProductCardManager';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { AlertContext } from '../../contexts/AlertContext';

const MAX_WORDS = 200;

const countWords = (text: string) => {
  return text.trim().length;
};

const ManagerBatchPage = () => {
  const { isReady, authenticatedUser } =
    useContext<UserContextType>(UserContext);
  const { getProposedBatches, refuseOrAcceptBatch } = useContext<BatchContextType>(BatchContext);
  const { showSuccessMessage } = useContext(AlertContext);
  
  const [batches, setBatches] = useState<Batch[]>([]);
  const [reason, setReason] = useState<Record<number, string>>({});
  const [error, setError] = useState<Record<number, string>>({});
  const [showTextareaId, setShowTextareaId] = useState<number | null>(null);

  const handleChangeTextarea = (
    id: number,
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const text = event.target.value;
    const wordCount = countWords(text);

    if (wordCount > MAX_WORDS) {
      setError((prev) => ({
        ...prev,
        [id]: `Maximum ${MAX_WORDS} mots autorisés (actuellement ${wordCount})`,
      }));
      return;
    }
    setError((prev) => ({ ...prev, [id]: '' }));
    setReason((prev) => ({ ...prev, [id]: text }));
  };

  const handleAccept = async (id: number) => {
    try {
      await refuseOrAcceptBatch(id, 'accept');
      handleRemoveBatch(id);
      const productName = batches.find((b) => b.id == id)?.name;
      showSuccessMessage(
        productName
          ? `Lot de ${productName} accepté avec succès`
          : 'Lot accepté avec succès !',
      );
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erreur inconnue';
      setError((prev) => ({
        ...prev,
        [id]: errorMessage,
      }));
    }
  };

  const handleValider = async (id: number) => {
    const text = reason[id]?.trim();

    try {
      await refuseOrAcceptBatch(id, 'refuse', text);
      const productName = batches.find((b) => b.id == id)?.name;
      showSuccessMessage(
        productName
          ? `Lot de ${productName} refusé avec succès`
          : 'Lot refusé avec succès !',
      );
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erreur inconnue';
      setError((prev) => ({
        ...prev,
        [id]: errorMessage,
      }));
      return;
    }
    setShowTextareaId(null);
    handleRemoveBatch(id);
  };

  const handleRefuse = (id: number) => {
    setShowTextareaId(id);
  };

  const handleRemoveBatch = (id: number) => {
    setBatches((prevBatches) => prevBatches.filter((batch) => batch.id !== id));
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    const fetchBatches = async () => {
      const allBatches = await getProposedBatches();
      if (allBatches) {
        setBatches(allBatches);
      }
    };
    fetchBatches();
  }, [isReady, getProposedBatches]);

  useEffect(() => {
    const fetchBatches = async () => {
      const allBatches = await getProposedBatches();
      if (allBatches) {
        setBatches(allBatches);
      }
    };
    fetchBatches();
  }, [isReady, getProposedBatches]);

  if (!authenticatedUser) {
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
        <h1>Vous n'êtes pas connecté</h1>
      </Container>
    );
  }

  if (authenticatedUser?.role !== 'manager') {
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
        <h1>Accès refusé</h1>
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
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 4,
            width: '100%',
            transition: 'all 0.3s ease',
            height: batch.id === showTextareaId ? 'auto' : 180,
          }}
        >
          <Box sx={{ flex: 2, border: '1px solid #ccc' }}>
            <ProductCardManager batch={batch} />
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              flex: 1,
              height: 180,
              maxHeight: 500,
            }}
          >
            <Box display="flex" gap={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleAccept(batch.id)}
              >
                Accepter
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  handleRefuse(batch.id);
                }}
                disabled={showTextareaId === batch.id}
              >
                Refuser
              </Button>
            </Box>
            {batch.id === showTextareaId && (
              <Box
                sx={{
                  mt: 1,

                  display: 'flex',
                  flexDirection: 'column',
                  width: 'fit-content',
                  boxSizing: 'border-box',
                }}
              >
                <Typography>Raison du refus :</Typography>
                <TextareaAutosize
                  aria-label="Raison du refus"
                  minRows={3}
                  placeholder="Maximum 300 mots"
                  data-testid="reason-textarea"
                  style={{
                    width: '400px',
                    minWidth: '200px',
                    resize: 'none',
                    boxSizing: 'border-box',
                  }}
                  value={reason[batch.id] || ''}
                  onChange={(e) => handleChangeTextarea(batch.id, e)}
                />

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleValider(batch.id)}
                  disabled={countWords(reason[batch.id] || '') < 10}
                >
                  Valider
                </Button>

                {error && (
                  <Typography color="error">{error[batch.id]}</Typography>
                )}
              </Box>
            )}
          </Box>
        </Box>
      ))}
    </Container>
  );
};
export default ManagerBatchPage;
