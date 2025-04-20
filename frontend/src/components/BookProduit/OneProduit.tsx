import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Typography,
} from '@mui/material';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { useContext } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';
import { Batch } from '../../types/batchTypes.ts';

interface OneProduitProps {
  batch: Batch;
}

const OneProduit: React.FC<OneProduitProps> = ({ batch }) => {
  const { basket, updateQuantity, removeFromBasket } =
    useContext<BasketContextType>(BasketContext);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const basketItem = basket?.find((item) => item.batch.id === batch.id);
    if (basketItem) {
      setQuantity(basketItem.quantity);
    }
  }, [basket, batch.id]);

  if (!batch) {
    console.warn('Données batch invalides :', batch);
    return <Typography variant="body1">Produit non disponible</Typography>;
  }

  const setAndUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromBasket(batch.id);
    } else if (newQuantity <= batch.availableQuantity) {
      setQuantity(newQuantity);
      updateQuantity(batch.id, newQuantity);
    }
  };

  const increaseQuantity = () => {
    setAndUpdateQuantity(quantity + 1);
  };
  const decreaseQuantity = () => {
    setAndUpdateQuantity(quantity - 1);
  };
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) {
      setQuantity(1);
    } else if (newQuantity > batch.availableQuantity) {
      setQuantity(batch.availableQuantity);
    } else {
      setQuantity(newQuantity);
    }
  };

  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'center',
        padding: 2,
        borderRadius: 2,
        maxWidth: 800,
      }}
    >
      <CardMedia
        component="img"
        image={batch.photoUrl}
        alt={batch.name}
        sx={{ width: 100, height: 100, marginRight: 2, borderRadius: 1 }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6">{batch.name}</Typography>
        <Typography variant="body2">{batch.description}</Typography>
        <Typography variant="body1">Prix: {batch.unitPrice}€</Typography>
      </CardContent>
      <Box display="flex" flexDirection="column" alignItems="center">
        <ButtonGroup variant="outlined" size="small">
          <Button
            onClick={decreaseQuantity}
            sx={{ backgroundColor: 'primary.main', color: 'black' }}
          >
            -
          </Button>
          <TextField
            type="number"
            value={quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
            size="small"
            sx={{
              width: 60,
              '& .MuiInputBase-input': {
                textAlign: 'center',
                padding: '8px 0',
                MozAppearance: 'textfield',
              },
            }}
            inputProps={{
              min: 1,
              max: batch.availableQuantity,
            }}
          />

          <Button
            onClick={increaseQuantity}
            disabled={quantity >= batch.availableQuantity}
            sx={{ backgroundColor: 'primary.main', color: 'black' }}
          >
            +
          </Button>
        </ButtonGroup>
        {quantity === batch.availableQuantity && (
          <Typography
            variant="caption"
            color="error"
            sx={{ mt: 1, display: 'block', textAlign: 'center' }}
          >
            Quantité maximale atteinte
          </Typography>
        )}
      </Box>
    </Card>
  );
};

export default OneProduit;
