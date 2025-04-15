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

interface ProductCardProps {
  batch: Batch;
  onRemove: (id: number) => void;
}
const MAX_WORDS = 300;

const countWords = (text: string) => {
  return text.trim().split(/\s+/).filter(Boolean).length;
};

const ProductCardManager: React.FC<ProductCardProps> = ({
  batch,
  onRemove,
}) => {
  const [popTextField, setPopTextField] = useState<boolean>(false);
  const {refuseOrAcceptBatch}  = useContext<BatchContextType>(BatchContext);
  const [reason, setReason] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleChangeTextarea = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = event.target.value;
    const wordCount = countWords(text);

    if (wordCount > MAX_WORDS) {
      setError(`Maximum ${MAX_WORDS} mots autorisés (actuellement ${wordCount})`);
    } else {
      setError('');
      setReason(text);
    }
  };

  const handleAccept = () => {
    refuseOrAcceptBatch(batch.id, 'accept');
    onRemove(batch.id);
  };

  const handleValider = () => {
    if (!reason.trim()) {
      alert('Veuillez entrer une raison');
      return;
    }
    refuseOrAcceptBatch(batch.id, 'refuse', reason);
    onRemove(batch.id);
  };

  return (
    <Card
      sx={{
        display: 'flex',
        padding: 2,
        borderRadius: 2,
        boxShadow: 3,
        width: '80%',
        maxWidth: 1000,
        margin: 'auto',
        overflow: 'visible', // Permet au menu de dépasser
        position: 'relative', // Assure que le menu est bien relatif au Card
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image={batch.photoUrl}
        alt={batch.name}
        sx={{ width: 150 }}
      />

      <CardContent sx={{ flex: 1, paddingLeft: 2 }}>
        <Typography variant="h6" component="div">
          {batch.company}
        </Typography>
        <Typography variant="h6" component="div">
          {batch.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {batch.description}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Prix: {batch.unitPrice}€
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', mr: 1 }}>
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
      <CardContent>
        <Box display="flex" flexDirection="column" gap={2} width={200}>
          <Box display="flex" justifyContent="space-between" gap={2}>
            <Box display="flex" gap={2} mt={2}>
              <Button
                variant="contained"
                color="secondary"
                sx={{ height: 40 }}
                onClick={() => {
                  setPopTextField(false);
                  handleAccept();
                }}
              >
                Accepter
              </Button>
            </Box>
            {!popTextField ? (
              <Box display="flex" gap={2} mt={2}>
                <Button
                  variant="contained"
                  color="secondary"
                  sx={{ height: 40 }}
                  onClick={() => setPopTextField(true)}
                >
                  Refuser
                </Button>
              </Box>
            ) : (
              <Box display="flex" gap={2} mt={2}>
                <Button
                  variant="contained"
                  color="secondary"
                  sx={{ height: 40 }}
                  onClick={() => {
                    setPopTextField(false);
                    handleValider();
                  }}
                >
                  Valider
                </Button>
              </Box>
            )}
          </Box>
          {popTextField && (
            <TextareaAutosize
              aria-label="minimum height"
              minRows={3}
              placeholder="Maximum 300 mots"
              style={{ width: 200 }}
              value={reason}
              onChange={handleChangeTextarea}
            />
          )}
        </Box>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </CardContent>
    </Card>
  );
};
export default ProductCardManager;

