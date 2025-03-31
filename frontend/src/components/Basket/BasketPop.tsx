import { useState } from 'react';
import {
  Popover,
  Box,
  Typography,
  Button,
  IconButton,
  Badge,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { BasketBatch } from '../../types/basketTypes';
import { useNavigate } from 'react-router-dom';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { useContext } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';

const BasketPopover = () => {
  const { basket, removeFromBasket } =
    useContext<BasketContextType>(BasketContext);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();

  const handleOpenBasket = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseBasket = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {/* Basket Icône */}
      <IconButton
        color="inherit"
        onClick={handleOpenBasket}
        sx={{ marginLeft: 'auto' }}
      >
        <Badge badgeContent={basket?.length || 0} color="error">
          <ShoppingCartIcon fontSize="large" sx={{ color: 'green' }} />
        </Badge>
      </IconButton>

      {/* Popover Basket */}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleCloseBasket}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box sx={{ width: 300, padding: 2 }}>
          <Typography variant="h6">Votre Panier</Typography>

          {basket && basket.length === 0 ? (
            <Typography variant="body1">Votre panier est vide.</Typography>
          ) : (
            basket?.map((basketBatch: BasketBatch) => {
              if (!basketBatch?.batch || !basketBatch.batch.product) {
                return null; // Ignore this batch if it doesn't have the required properties
              }

              return (
                <Box
                  key={basketBatch.batch.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 1,
                  }}
                >
                  <img
                    src={basketBatch.batch.photo.url}
                    alt={basketBatch.batch.product.name}
                    style={{ width: 80, height: 80, marginRight: 10 }}
                  />
                  <Box>
                    <Typography variant="body2">
                      {basketBatch.batch.product.name}
                    </Typography>
                    <Typography variant="body2">
                      {basketBatch.batch.product.description}
                    </Typography>
                    <Typography variant="body2">
                      {basketBatch.batch.unitPrice} €
                    </Typography>
                  </Box>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => removeFromBasket(basketBatch.batch.id)}
                  >
                    X
                  </Button>
                </Box>
              );
            })
          )}

          {basket && basket.length > 0 && (
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ marginTop: 2 }}
              onClick={() => navigate('/booking')}
            >
              Finaliser la réservation
            </Button>
          )}
        </Box>
      </Popover>
    </>
  );
};

export default BasketPopover;
