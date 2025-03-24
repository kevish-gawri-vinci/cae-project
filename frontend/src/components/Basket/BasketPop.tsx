import { useState, useContext } from 'react';
import { Popover, Box, Typography, Button, IconButton, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { BasketContext } from '../../contexts/BasketContext';
import { BasketContextType, Batch } from '../../types';
import { useNavigate } from 'react-router-dom';

const BasketPopover = () => {
  const { basket, removeFromBasket } = useContext<BasketContextType>(BasketContext);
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
      {/* Icône du panier */}
      <IconButton color="inherit" onClick={handleOpenBasket}>
        <Badge badgeContent={basket.basket.length} color="error">
          <ShoppingCartIcon />
        </Badge>
      </IconButton>

      {/* Popover du panier */}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleCloseBasket}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box sx={{ width: 300, padding: 2 }}>
          <Typography variant="h6">Votre Panier</Typography>

          {basket.basket.length === 0 ? (
            <Typography variant="body1">Votre panier est vide.</Typography>
          ) : (
            basket.basket.map((batch: Batch) => (
              <Box key={batch.id} sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                <img src={batch.photo.url} alt={batch.produit.name} style={{ width: 50, height: 50, marginRight: 10 }} />
                <Box>
                  <Typography variant="body2">{batch.produit.name}</Typography>
                  <Typography variant="body2">{batch.produit.description}</Typography>
                  <Typography variant="body2">{batch.price} €</Typography>
                </Box>
                <Button size="small" color="error" onClick={() => removeFromBasket(batch.id)}>X</Button>
              </Box>
            ))
          )}

          {basket.basket.length > 0 && (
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
