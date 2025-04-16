import { BasketContext } from '../../contexts/BasketContext.tsx';
import { useContext, useState } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';
import { UserContextType } from '../../types/types.ts';
import { UserContext } from '../../contexts/UserContext.tsx';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  ButtonGroup,
  TextField,
} from '@mui/material';
import { Batch } from '../../types/batchTypes';

interface ProductCardProps {
  batch: Batch;
}

const ProductCardHomePage: React.FC<ProductCardProps> = ({ batch }) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const { addToBasket } = useContext<BasketContextType>(BasketContext);
  const [quantity, setQuantity] = useState(1);

  const setAndUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      setQuantity(1);
    } else if (newQuantity <= batch.availableQuantity) {
      setQuantity(newQuantity);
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
  const handleAddToBasket = () => {
    if (quantity > 0 && quantity <= batch.availableQuantity) {
      addToBasket(batch, quantity);
      setQuantity(1);
    }
  };

  return (
    <Card
      sx={{
        maxWidth: 300,
        padding: 2,
        border: '1px solid',
        borderColor: 'secondary.main',
        borderRadius: 2,
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image={batch.photoUrl}
        alt={batch.name}
      />
      <CardContent>
        <Typography variant="h6">{batch.name}</Typography>
        <Typography variant="body2">{batch.description}</Typography>
        <Typography variant="body1">Prix: {batch.unitPrice}€</Typography>

        {authenticatedUser?.role === 'customer' && (
          <>
            <ButtonGroup variant="outlined" size="small" sx={{ mt: 1 }}>
              <Button
                onClick={decreaseQuantity}
                sx={{ bgcolor: 'primary.main', color: 'black' }}
                aria-label="Diminuer la quantité"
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
                sx={{ bgcolor: 'primary.main', color: 'black' }}
                aria-label="Augmenter la quantité"
              >
                +
              </Button>
            </ButtonGroup>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => handleAddToBasket()}
            >
              Ajouter au panier
            </Button>
          </>
        )}
      </CardContent>
      {quantity === batch.availableQuantity && (
        <Typography
          variant="caption"
          color="error"
          sx={{ mt: 1, display: 'block', textAlign: 'center' }}
        >
          Quantité maximale atteinte
        </Typography>
      )}
    </Card>
  );
};

export default ProductCardHomePage;
