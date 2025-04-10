import React, { useEffect, useState } from 'react';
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
import { Batche } from '../../types/batcheTypes.ts';

interface OneProduitProps {
  batche: Batche;
}

const OneProduit: React.FC<OneProduitProps> = ({ batche }) => {
  const { basket, updateQuantity, removeFromBasket } =
    useContext<BasketContextType>(BasketContext);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const basketItem = basket?.find((item) => item.batche.id === batche.id);
    if (basketItem) {
      setQuantity(basketItem.quantity);
    }
  }, [basket, batche.id]);

  if (!batche || !batche.product) {
    console.warn('Données batch invalides :', batche);
    return <Typography variant="body1">Produit non disponible</Typography>;
  }
  const maxStock = batche.stock - batche.reserverdQuantity;

  const setAndUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromBasket(batche.id);
    } else if (newQuantity <= maxStock) {
      setQuantity(newQuantity);
      updateQuantity(batche.id, newQuantity);
    }
  };

  const increaseQuantity = () => {
    setAndUpdateQuantity(quantity + 1);
  };
  const decreaseQuantity = () => {
    setAndUpdateQuantity(quantity - 1);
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
        image={batche.photo.url}
        alt={batche.product.name}
        sx={{ width: 100, height: 100, marginRight: 2, borderRadius: 1 }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6">{batche.product.name}</Typography>
        <Typography variant="body2">{batche.product.description}</Typography>
        <Typography variant="body1">Prix: {batche.unitPrice}€</Typography>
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
          disabled={quantity >= maxStock}
          sx={{ backgroundColor: 'primary.main', color: 'black' }}
        >
          +
        </Button>
      </ButtonGroup>
    </Card>
  );
};

export default OneProduit;
