import { useContext, useState } from 'react';
import { Batch, BatchContextType } from '../../types/batchTypes';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
  TextareaAutosize,
} from '@mui/material';
import { BatchContext } from '../../contexts/BatchContext';
import { AlertContext } from '../../contexts/AlertContext';

interface ProductCardProps {
  batch: Batch;
  handleRemoveBatch: (id: number) => void;
}

const MAX_WORDS = 200;

const ProductCardManager: React.FC<ProductCardProps> = ({
  batch,
  handleRemoveBatch,
}) => {
  const [reason, setReason] = useState<String>('');
  const [error, setError] = useState<String>('');
  const { refuseOrAcceptBatch } = useContext<BatchContextType>(BatchContext);
  const [showTextareaId, setShowTextareaId] = useState<number | null>(null);
  const { showSuccessMessage } = useContext(AlertContext);

  const handleAccept = async (id: number) => {
    try {
      await refuseOrAcceptBatch(id, 'accept');
      handleRemoveBatch(id);
      showSuccessMessage(
        batch.name
          ? `Lot de ${batch.name} accepté avec succès`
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
      showSuccessMessage(
        batch.name
          ? `Lot de ${batch.name} refusé avec succès`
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

  const countWords = (text: string) => {
    return text.trim().length;
  };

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

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 3,
        padding: 2,
        marginBottom: 2,
        alignItems: 'flex-start',
        width: '100%',
        maxWidth: 1000,
        margin: 'auto',
        border: 'none',
        boxShadow: 'none',
        backgroundColor: 'transparent',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          padding: 2,
          border: '1px solid #ccc',
          borderRadius: 2,
          boxShadow: 2,
          marginBottom: 2,
          backgroundColor: '#fff',
          width: '100%',
          maxWidth: 1000,
          margin: 'auto',
          alignItems: 'flex-start',
        }}
      >
        <Card
          sx={{
            display: 'flex',
            width: 600,
            minHeight: 180,
            padding: 2,
            borderRadius: 2,
            border: 'none',
            boxShadow: 'none',
            backgroundColor: 'transparent',
          }}
        >
          <CardMedia
            component="img"
            image={batch.photoUrl}
            alt={batch.name}
            sx={{
              width: 200,
              height: 150,
              objectFit: 'cover',
              borderRadius: 2,
            }}
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/150';
            }}
          />

          <CardContent sx={{ flex: 1, paddingLeft: 2 }}>
            <Typography variant="h6" component="div" data-testid="product-name">
              {batch.name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              data-testid="description"
            >
              {batch.description}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Prix: {batch.unitPrice}€
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 'bold', mr: 1 }}
                >
                  quandtité disponible:
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 'bold',
                    bgcolor: 'primary.main',
                    color: 'black',
                    borderRadius: 1,
                    padding: 0.5,
                  }}
                >
                  {batch.availableQuantity}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          flex: 1,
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
              mt: 2,
              p: 2,
              backgroundColor: '#f9f9f9',
              borderRadius: 2,
              boxShadow: 1,
              width: 435,
            }}
          >
            <Typography variant="body2" gutterBottom>
              Raison du refus :
            </Typography>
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
              sx={{ mt: 1 }}
              variant="contained"
              color="error"
              onClick={() => handleValider(batch.id)}
              disabled={countWords(reason[batch.id] || '') < 10}
            >
              Valider
            </Button>

            {error && <Typography color="error">{error[batch.id]}</Typography>}
          </Box>
        )}
      </Box>
    </Box>
  );
};
export default ProductCardManager;
