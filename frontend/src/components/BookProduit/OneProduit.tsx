import React, { useEffect, useState } from 'react';
import { Batch } from '../../types/basketTypes';
import {
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from '@mui/material';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { useContext } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';

interface OneProduitProps {
  batch: Batch;
}

const OneProduit: React.FC<OneProduitProps> = ({ batch }) => {
  const { basket, updateQuantity } =
    useContext<BasketContextType>(BasketContext);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const basketItem = basket?.find((item) => item.batch.id === batch.id);
    if (basketItem) {
      setQuantity(basketItem.quantity);
    }
  }, [basket, batch.id]);

  if (!batch || !batch.product) {
    console.warn('Données batch invalides :', batch);
    return <Typography variant="body1">Produit non disponible</Typography>;
  }
  const increaseQuantity = () => {
    setQuantity((q) => q + 1);
    updateQuantity(batch.id, quantity + 1);
  };
  const decreaseQuantity = () => {
    setQuantity((q) => (q > 1 ? q - 1 : 1));
    updateQuantity(batch.id, quantity - 1);
  };

  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'center',
        padding: 2,
        borderRadius: 2,
        maxWidth: 400,
      }}
    >
      <CardMedia
        component="img"
        image={batch.photo.url}
        alt={batch.product.name}
        sx={{ width: 100, height: 100, marginRight: 2, borderRadius: 1 }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6">{batch.product.name}</Typography>
        <Typography variant="body2">{batch.product.description}</Typography>
        <Typography variant="body1">Prix: {batch.unitPrice}€</Typography>
      </CardContent>
      <ButtonGroup variant="outlined" size="small">
        <Button
          onClick={decreaseQuantity}
          sx={{ backgroundColor: 'primary.main', color: 'black' }}
        >
          -
        </Button>
        <Typography
          variant="body1"
          sx={{ padding: '0 8px', minWidth: 24, textAlign: 'center' }}
        >
          {quantity}
        </Typography>
        <Button
          onClick={increaseQuantity}
          sx={{ backgroundColor: 'primary.main', color: 'black' }}
        >
          +
        </Button>
      </ButtonGroup>
    </Card>
  );
};

export default OneProduit;
