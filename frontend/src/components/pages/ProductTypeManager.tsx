import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Container,
  Grid,
  Divider,
  Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { BatchContext } from '../../contexts/BatchContext';
import {
  BatchContextType,
  ProductType,
  EditProductType,
} from '../../types/batchTypes';
import { AlertContext } from '../../contexts/AlertContext';

// Interface supprimée car non utilisée

const ProductTypeManager: React.FC = () => {
  // États pour gérer les données et l'interface
  const [typeName, setTypeName] = useState<string>('');
  const [types, setTypes] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [openEditDialog, setOpenEditDialog] = useState<boolean>(false);
  const [oldType, setOldType] = useState<string>('');
  const [newType, setNewType] = useState<string>('');
  const { showSuccessMessage } = useContext(AlertContext);

  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const { getAllProductType, createProductType, editProductType } =
    useContext<BatchContextType>(BatchContext);

  useEffect(() => {
    const fetchProductTypes = async () => {
      setLoading(true);
      const allType = await getAllProductType();
      console.log(allType);

      if (allType) {
        setTypes(allType);
      }
      setLoading(false);
    };
    fetchProductTypes();
  }, [getAllProductType]);

  const handleAddType = async (): Promise<void> => {
    if (typeName.trim() === '') {
      setError('Le nom du type ne peut pas être vide');
      return;
    }
    try {
      await createProductType(typeName);
      setTypeName('');
      showSuccessMessage('Type de produit ajouté avec succès');
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError("Erreur lors de l'ajout: " + errorMessage);
      showSnackbar('error', "Erreur lors de l'ajout du type de produit");
    } finally {
      setLoading(false);
    }
  };

  const hangleEditType = async (newT: string, oldT: string) => {
    if (newT.trim() === '') {
      setError('Le nom du type ne peut pas être vide');
      return;
    }
    const editProductTypeData: EditProductType = {
      newProductType: newT,
      oldProductType: oldT,
    };
    try {
      await editProductType(editProductTypeData);
      setNewType('');
      setOldType('');
      showSuccessMessage('Type de produit modifié avec succès');
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError('Erreur lors de la modification: ' + errorMessage);
      showSnackbar(
        'error',
        'Erreur lors de la modification du type de produit',
      );
    }
  };

  const openEdit = (): void => {
    setOpenEditDialog(true);
  };

  const closeEditDialog = (): void => {
    setOpenEditDialog(false);
  };

  const showSnackbar = (
    severity: 'success' | 'error' | 'warning' | 'info',
    message: string,
  ): void => {
    setError(severity === 'error' ? message : '');
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = (): void => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="lg">
      <Paper elevation={3} sx={{ padding: 3, marginTop: 4, marginBottom: 4 }}>
        <Typography variant="h4" gutterBottom color="primary">
          Gestion des Types de Produits
        </Typography>
        <Divider sx={{ marginBottom: 3 }} />

        <Grid container spacing={3}>
          {/* Formulaire d'ajout */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={2}
              sx={{ padding: 2, bgcolor: 'background.default' }}
            >
              <Typography variant="h6" gutterBottom color="primary">
                Ajouter un nouveau type
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <TextField
                  label="Nom du type"
                  variant="outlined"
                  value={typeName}
                  onChange={(e) => setTypeName(e.target.value)}
                  fullWidth
                  margin="normal"
                  size="small"
                  error={!!error && error.includes('ajout')}
                  helperText={error && error.includes('ajout') ? error : ''}
                  sx={{ flexGrow: 1 }}
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddType}
                  disabled={typeName.trim() === '' || loading}
                  startIcon={
                    loading ? <CircularProgress size={20} /> : <AddIcon />
                  }
                  sx={{ marginTop: 2, height: 40 }}
                >
                  Ajouter
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Liste des types */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={2}
              sx={{ padding: 2, bgcolor: 'background.default' }}
            >
              <Typography variant="h6" gutterBottom color="primary">
                Types de produits existants
              </Typography>

              {loading && (
                <Box
                  sx={{ display: 'flex', justifyContent: 'center', padding: 2 }}
                >
                  <CircularProgress />
                </Box>
              )}

              {!loading && types.length === 0 && (
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ padding: 2 }}
                >
                  Aucun type de produit disponible
                </Typography>
              )}

              <List sx={{ maxHeight: 400, overflow: 'auto' }}>
                {types.map((type, index) => (
                  <ListItem
                    key={index}
                    divider={index < types.length - 1}
                    secondaryAction={
                      <Box>
                        <IconButton
                          edge="end"
                          onClick={() => {
                            openEdit();
                            setOldType(type.type);
                          }}
                          color="primary"
                          size="small"
                          sx={{ mr: 1 }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Box>
                    }
                  >
                    <ListItemText
                      primary={type.type}
                      primaryTypographyProps={{ fontWeight: 'medium' }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      <Dialog
        open={openEditDialog}
        onClose={closeEditDialog}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Modifier le type</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nouveau nom du type"
            type="text"
            fullWidth
            variant="outlined"
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
            error={!!error && error.includes('modification')}
            helperText={error && error.includes('modification') ? error : ''}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog} color="inherit">
            Annuler
          </Button>
          <Button
            onClick={() => {
              hangleEditType(newType, oldType);
            }}
            color="primary"
            variant="contained"
            disabled={loading || newType.trim() === ''}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProductTypeManager;
