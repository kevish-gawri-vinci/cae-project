import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  Badge,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useState } from 'react';
import { useFreeSaleBasket } from '../../contexts/FreeSaleBasketContext';

const FreeSaleBasketPop = ({
  onConfirm,
}: {
  onConfirm: () => Promise<void>;
}) => {
  const { basket, removeFromBasket, clearBasket } = useFreeSaleBasket();
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleValidate = async () => {
    await onConfirm();
    clearBasket();
    setDialogOpen(false);
    setOpen(false);
  };

  const totalPrice = basket.reduce(
    (acc, item) => acc + item.batch.unitPrice * item.quantity,
    0,
  );

  return (
    <>
      <Fab
        color="primary"
        onClick={() => setOpen(!open)}
        sx={{
          position: 'fixed',
          bottom: 180,
          right: 24,
          width: 70,
          height: 70,
          zIndex: 1500,
        }}
      >
        <Badge badgeContent={basket.length} color="error">
          <ShoppingCartIcon />
        </Badge>
      </Fab>

      {open && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 260,
            right: 16,
            width: 320,
            bgcolor: 'background.paper',
            boxShadow: 3,
            borderRadius: 2,
            p: 2,
            zIndex: 1300,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Panier de vente libre
          </Typography>

          {basket.length === 0 ? (
            <Typography>Panier vide.</Typography>
          ) : (
            basket.map(({ batch, quantity }) => (
              <Box key={batch.id} display="flex" alignItems="center" mb={1}>
                <img
                  src={batch.photoUrl}
                  alt={batch.name}
                  style={{
                    width: 50,
                    height: 50,
                    marginRight: 10,
                    borderRadius: 4,
                  }}
                />
                <Box flex={1}>
                  <Typography variant="body2">{batch.name}</Typography>
                  <Typography variant="body2">
                    Quantité : {quantity} — Prix :{' '}
                    {(batch.unitPrice * quantity).toFixed(2)} €
                  </Typography>
                </Box>
                <IconButton
                  onClick={() => removeFromBasket(batch.id)}
                  size="small"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            ))
          )}

          {basket.length > 0 && (
            <>
              <Typography variant="subtitle1" sx={{ mt: 2 }}>
                Total : {totalPrice.toFixed(2)} €
              </Typography>
              <Button
                variant="contained"
                color="success"
                fullWidth
                onClick={() => setDialogOpen(true)}
                sx={{ mt: 1 }}
              >
                Valider
              </Button>
            </>
          )}
        </Box>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Confirmer la vente libre</DialogTitle>
        <DialogContent>
          <Typography>
            Êtes-vous sûr de vouloir valider cette vente ? Cela mettra à jour le
            stock des produits.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Annuler</Button>
          <Button onClick={handleValidate} variant="contained" color="primary">
            Confirmer
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default FreeSaleBasketPop;
