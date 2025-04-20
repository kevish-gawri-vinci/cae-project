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
              <Typography
                variant="body1"
                sx={{
                  px: 1,
                  minWidth: 24,
                  textAlign: 'center',
                  lineHeight: '36px',
                }}
              >
                {quantity}
              </Typography>
              <Button
                onClick={increaseQuantity}
                disabled={quantity >= batch.availableQuantity}
                sx={{ bgcolor: 'primary.main', color: 'black' }}
                aria-label="Augmenter la quantité"
                data-testid="Augmenter la quantité"
              >
                +
              </Button>
            </ButtonGroup>

            <Button
              variant="contained"
              color="primary"
              data-testid="add-to-basket"
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => handleAddToBasket()}
            >
              Ajouter au panier
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCardHomePage;
