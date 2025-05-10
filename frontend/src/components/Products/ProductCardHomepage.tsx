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
  Alert,
} from '@mui/material';
import { Batch } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext.tsx';
import { BatchContextType } from '../../types/batchTypes.ts';
import { AlertContext } from '../../contexts/AlertContext';

interface ProductCardProps {
  batch: Batch;
  onRemove?: (id: number) => void;
}

const ProductCardHomePage: React.FC<ProductCardProps> = ({
  batch,
  onRemove,
}) => {
  const { showSuccessMessage } = useContext(AlertContext);
  const { removeFromSale } = useContext<BatchContextType>(BatchContext);
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const { addToBasket } = useContext<BasketContextType>(BasketContext);
  const [availableQuantity, setAvailableQuantity] = useState(
    batch.availableQuantity,
  );
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  const setAndUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      setQuantity(1);
    } else if (newQuantity <= batch.availableQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleRemoveFromSale = async () => {
    setError('');
    try {
      await removeFromSale(batch.id, quantity);
      setAvailableQuantity((prev) => {
        const newValue = prev - quantity;
        if (newValue === 0 && onRemove) {
          onRemove(batch.id);
        }
        return newValue;
      });
      setQuantity(1);
      showSuccessMessage('Stock retiré avec succès');
    } catch {
      setError('Erreur lors du retrait');
    }
  };

  const increaseQuantity = () => {
    setAndUpdateQuantity(quantity + 1);
  };
  const decreaseQuantity = () => {
    setAndUpdateQuantity(quantity - 1);
  };

  const handleQuantityChange = (newQuantity: string) => {
    const parsedQuantity = parseInt(newQuantity, 10);
    if (isNaN(parsedQuantity) || parsedQuantity < 1) {
      setQuantity(1);
    } else if (parsedQuantity > batch.availableQuantity) {
      setQuantity(batch.availableQuantity);
    } else {
      setQuantity(parsedQuantity);
    }
  };
  const handleAddToBasket = () => {
    setError('');
    if (quantity > 0 && quantity <= batch.availableQuantity) {
      try {
        addToBasket(batch, quantity);
      } catch (e) {
        console.error(e);
        setError(e instanceof Error ? e.message : String(e));
        return;
      }
      setQuantity(1);
    }
  };

  return (
    <Card
      sx={{
        width: 280,
        maxWidth: 300,
        padding: 2,
        border: '1px solid',
        borderColor: 'secondary.main',
        borderRadius: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: 3,
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: 6,
        },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <CardMedia
        component="img"
        sx={{
          height: 180,
          width: '100%',
          objectFit: 'cover',
          mb: 2,
          borderRadius: 1,
        }}
        image={batch.photoUrl}
        alt={batch.name}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          {batch.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {batch.description}
        </Typography>
        <Typography variant="body1" fontWeight="bold">
          Prix: {batch.unitPrice}€
        </Typography>

        {['customer', 'volunteer', 'manager'].includes(
          authenticatedUser?.role || '',
        ) && (
          <>
            <ButtonGroup
              variant="outlined"
              size="small"
              sx={{ mt: 1, height: 36 }}
            >
              <Button
                onClick={decreaseQuantity}
                sx={{
                  bgcolor: 'primary.main',
                  color: 'black',
                  minWidth: 36,
                  height: '100%',
                  fontWeight: 'bold',
                }}
                aria-label="Diminuer la quantité"
              >
                -
              </Button>
              <TextField
                type="text"
                value={quantity}
                onChange={(e) => handleQuantityChange(e.target.value)}
                size="small"
                sx={{
                  width: 60,
                  '& .MuiInputBase-root': {
                    height: '100%',
                    textAlign: 'center',
                    input: {
                      textAlign: 'center',
                      padding: 0,
                    },
                  },
                }}
                inputProps={{
                  min: 1,
                  max: availableQuantity,
                }}
              />
              <Button
                onClick={increaseQuantity}
                disabled={quantity >= availableQuantity}
                sx={{
                  bgcolor: 'primary.main',
                  color: 'black',
                  minWidth: 36,
                  height: '100%',
                  fontWeight: 'bold',
                }}
                aria-label="Augmenter la quantité"
                data-testid="Augmenter la quantité"
              >
                +
              </Button>
            </ButtonGroup>

            {authenticatedUser?.role === 'customer' ? (
              <Button
                variant="contained"
                color="primary"
                data-testid="add-to-basket"
                fullWidth
                sx={{ mt: 1, textTransform: 'none', fontWeight: 'bold' }}
                onClick={handleAddToBasket}
              >
                Ajouter au panier
              </Button>
            ) : (
              <>
                <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                  Quantité disponible : {availableQuantity}
                </Typography>
                <Button
                  variant="contained"
                  color="error"
                  fullWidth
                  sx={{ mt: 1, textTransform: 'none', fontWeight: 'bold' }}
                  onClick={handleRemoveFromSale}
                >
                  Retirer de la vente
                </Button>
              </>
            )}

            {error && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {error}
              </Alert>
            )}
          </>
        )}
      </CardContent>
      {quantity === availableQuantity && (
        <Typography
          variant="caption"
          color="error"
          sx={{ mt: 1, textAlign: 'center' }}
        >
          Quantité maximale atteinte
        </Typography>
      )}
    </Card>
  );
};

export default ProductCardHomePage;
