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
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useState, useContext } from 'react';
import { SaleLine } from '../../types/basketTypes';
import { Batch } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext';
import { AlertContext } from '../../contexts/AlertContext';

const FreeSaleBasketPop = ({
  saleLines,
  batches,
  setSaleLines,
}: {
  saleLines: SaleLine[];
  batches: Batch[];
  setSaleLines: React.Dispatch<React.SetStateAction<SaleLine[]>>;
}) => {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { finalizeSale } = useContext(BatchContext);
  const [error, setError] = useState('');
  const { showSuccessMessage } = useContext(AlertContext);

  const handleValidate = async () => {
    setError('');
    try {
      await finalizeSale(saleLines);
      showSuccessMessage('Vente libre sauvegardée avec succès !');
      setSaleLines([]);
    } catch (e) {
      setError('Erreur lors de la finalisation de la vente libre');
    }
    setDialogOpen(false);
    setOpen(false);
  };

  const handleRemoveFromBasket = (id: number) => {
    const saleLine = saleLines.find((s) => s.batchId === id);
    if (!saleLine) return;
    const index = saleLines.indexOf(saleLine);
    const updatedSaleLines = [...saleLines];
    updatedSaleLines.splice(index, 1);
    setSaleLines(updatedSaleLines);
  };

  const totalPrice = saleLines.reduce((acc, saleLine) => {
    const batch = batches.find((b) => b.id === saleLine.batchId);
    if (!batch) return acc;
    return acc + saleLine.quantity * batch.unitPrice;
  }, 0);

  return (
    <>
      {error ? <Alert severity="error">{error}</Alert> : <></>}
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
        <Badge badgeContent={saleLines.length} color="error">
          <ShoppingCartIcon />
        </Badge>
      </Fab>

      {open && (
        <Box
          sx={{
            position: 'absolute',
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

          {saleLines.length === 0 ? (
            <Typography>Panier vide.</Typography>
          ) : (
            saleLines.map((saleLine) => {
              const batch = batches.find((b) => b.id === saleLine.batchId);
              if (!batch) return null;
              return (
                <Box
                  key={saleLine.batchId}
                  display="flex"
                  alignItems="center"
                  mb={1}
                >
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
                      Quantité : {saleLine.quantity} — Prix :{' '}
                      {(saleLine.quantity * batch.unitPrice).toFixed(2)} €
                    </Typography>
                  </Box>
                  <IconButton
                    onClick={() => handleRemoveFromBasket(batch.id)}
                    size="small"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              );
            })
          )}

          {saleLines.length > 0 && (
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
