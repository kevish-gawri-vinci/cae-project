import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Collapse,
  Stack,
  TextField,
  Button,
} from '@mui/material';
import React, { useState } from 'react';
import { Batch } from '../../types/batchTypes';

interface ProductCardProps {
  handleAddToBasket: (batchId: number, quantity: number) => void;
  batch: Batch;
}

const ProductCard: React.FC<ProductCardProps> = ({
  handleAddToBasket,
  batch,
}) => {
  const [inputQuantity, setInputQuantity] = useState(1);
  const [open, setOpen] = useState(false);

  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        p: 2,
        cursor: 'pointer',
      }}
      onClick={() => setOpen(!open)}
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
        <Collapse in={open} unmountOnExit>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Quantité vendue"
              type="number"
              inputProps={{ min: 1 }}
              value={inputQuantity}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setInputQuantity(Number(e.target.value))}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToBasket(batch.id, inputQuantity);
              }}
            >
              Ajouter
            </Button>
          </Stack>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
