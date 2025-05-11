import React, { useState, useEffect } from 'react';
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
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// Interface pour l'objet d'édition
interface EditingType {
  oldType: string;
  newType: string;
}

// Interface pour la réponse de l'API
interface ApiResponse {
  success: boolean;
  message?: string;
}

const ProductTypeManager: React.FC = () => {
  // États pour gérer les données et l'interface
  const [typeName, setTypeName] = useState<string>('');
  const [types, setTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [openEditDialog, setOpenEditDialog] = useState<boolean>(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
  const [editingType, setEditingType] = useState<EditingType>({
    oldType: '',
    newType: '',
  });
  const [typeToDelete, setTypeToDelete] = useState<string>('');
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);

  // Chargement des types au démarrage
  useEffect(() => {
    fetchProductTypes();
  }, []);

  // Fonction pour récupérer les types
  const fetchProductTypes = async (): Promise<void> => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Aucun token trouvé. Veuillez vous reconnecter.');
      }

      const response = await fetch('/api/products/types', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setTypes(Array.isArray(data) ? data : []);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError('Erreur de chargement: ' + errorMessage);
      showSnackbar('error', 'Erreur de chargement des types de produits');
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour ajouter un type
  const handleAddType = async (): Promise<void> => {
    if (typeName.trim() === '') {
      setError('Le nom du type ne peut pas être vide');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Aucun token trouvé. Veuillez vous reconnecter.');
      }

      const response = await fetch('/api/products/type', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productType: typeName }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`,
        );
      }

      await fetchProductTypes();
      setTypeName('');
      setSuccess('Type de produit ajouté avec succès');
      showSnackbar('success', 'Type de produit ajouté avec succès');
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

  // Fonctions pour gérer la modification
  const openEdit = (type: string): void => {
    setEditingType({ oldType: type, newType: type });
    setOpenEditDialog(true);
  };

  const closeEditDialog = (): void => {
    setOpenEditDialog(false);
  };

  const handleEditType = async (): Promise<void> => {
    if (editingType.newType.trim() === '') {
      setError('Le nouveau nom du type ne peut pas être vide');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Aucun token trouvé. Veuillez vous reconnecter.');
      }

      const response = await fetch('/api/products/type/edit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldProductType: editingType.oldType,
          newProductType: editingType.newType,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`,
        );
      }

      await fetchProductTypes();
      closeEditDialog();
      setSuccess('Type de produit modifié avec succès');
      showSnackbar('success', 'Type de produit modifié avec succès');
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
    } finally {
      setLoading(false);
    }
  };

  // Fonctions pour gérer la suppression (si nécessaire dans le futur)
  const openDelete = (type: string): void => {
    setTypeToDelete(type);
    setOpenDeleteDialog(true);
  };

  const closeDeleteDialog = (): void => {
    setOpenDeleteDialog(false);
  };

  const handleDeleteType = async (): Promise<void> => {
    // Cette fonction est préparée mais non implémentée car l'API de suppression
    // n'est pas fournie dans vos exemples. Vous pouvez l'implémenter plus tard.
    setOpenDeleteDialog(false);
    showSnackbar(
      'info',
      "La fonctionnalité de suppression n'est pas encore implémentée",
    );
  };

  // Gestion des snackbars
  const showSnackbar = (
    severity: 'success' | 'error' | 'warning' | 'info',
    message: string,
  ): void => {
    setSuccess(severity === 'success' ? message : '');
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
                          onClick={() => openEdit(type)}
                          color="primary"
                          size="small"
                          sx={{ mr: 1 }}
                        >
                          <EditIcon />
                        </IconButton>
                        {/* Bouton de suppression désactivé car non implémenté dans l'API */}
                        <IconButton
                          edge="end"
                          onClick={() => openDelete(type)}
                          color="error"
                          size="small"
                          disabled={true}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    }
                  >
                    <ListItemText
                      primary={type}
                      primaryTypographyProps={{ fontWeight: 'medium' }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      {/* Boîte de dialogue pour modifier un type */}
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
            value={editingType.newType}
            onChange={(e) =>
              setEditingType({ ...editingType, newType: e.target.value })
            }
            error={!!error && error.includes('modification')}
            helperText={error && error.includes('modification') ? error : ''}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog} color="inherit">
            Annuler
          </Button>
          <Button
            onClick={handleEditType}
            color="primary"
            variant="contained"
            disabled={loading || editingType.newType.trim() === ''}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Boîte de dialogue pour supprimer un type (préparé pour une future implémentation) */}
      <Dialog
        open={openDeleteDialog}
        onClose={closeDeleteDialog}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Confirmer la suppression</DialogTitle>
        <DialogContent>
          <Typography>
            Êtes-vous sûr de vouloir supprimer le type "{typeToDelete}" ?
          </Typography>
          <Typography
            variant="caption"
            color="error"
            sx={{ mt: 1, display: 'block' }}
          >
            Cette action est irréversible et pourrait affecter les produits
            associés à ce type.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteDialog} color="inherit">
            Annuler
          </Button>
          <Button onClick={handleDeleteType} color="error" variant="contained">
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar pour les notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={error ? 'error' : success ? 'success' : 'info'}
          sx={{ width: '100%' }}
        >
          {error || success}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProductTypeManager;
