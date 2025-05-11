import { useEffect, useState } from 'react';
import {
  Popover,
  Box,
  Typography,
  Button,
  IconButton,
  Badge,
  CircularProgress,
  Container,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { BasketBatch } from '../../types/basketTypes';
import { useNavigate } from 'react-router-dom';
import { BasketContext } from '../../contexts/BasketContext.tsx';
import { UserContext } from '../../contexts/UserContext.tsx';
import { UserContextType } from '../../types/types.ts';
import { useContext } from 'react';
import { BasketContextType } from '../../types/basketTypes.ts';

const BasketPopover = () => {
  const { basket, removeFromBasket } =
    useContext<BasketContextType>(BasketContext);
  const { isReady } = useContext<UserContextType>(UserContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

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
        data-testid="basket-icon"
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
          {loading && (
            <Container
              maxWidth="sm"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '300px',
              }}
            >
              <CircularProgress />
            </Container>
          )}

          {basket && basket.length === 0 ? (
            <Typography variant="body1">Votre panier est vide.</Typography>
          ) : (
            basket?.map((basketBatch: BasketBatch) => {
              if (!basketBatch?.batch) {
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
                    src={basketBatch.batch.photoUrl}
                    alt={basketBatch.batch.name}
                    style={{ width: 80, height: 80, marginRight: 10 }}
                  />
                  <Box>
                    <Typography variant="body2">
                      {basketBatch.batch.name}
                    </Typography>
                    <Typography variant="body2">
                      {basketBatch.batch.description}
                    </Typography>
                    <Typography variant="body2">
                      {basketBatch.batch.unitPrice} €
                    </Typography>
                  </Box>
                  <Button
                    size="small"
                    color="error"
                    data-testid="remove-from-basket"
                    onClick={() => removeFromBasket(basketBatch.batch.id)}
                  >
                    <DeleteIcon />
                  </Button>
                </Box>
              );
            })
          )}

          {basket && basket.length > 0 && (
            <Button
              variant="contained"
              color="primary"
              data-testid="Finaliser la réservation"
              fullWidth
              sx={{ marginTop: 2 }}
              onClick={() => {
                navigate('/booking');
                handleCloseBasket();
              }}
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
