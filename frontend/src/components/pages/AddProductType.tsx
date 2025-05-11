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
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

// Interface pour l'objet d'édition
interface EditingType {
  oldType: string;
  newType: string;
}

const AddProductType: React.FC = () => {
  // États pour gérer les données et l'interface
  const [typeName, setTypeName] = useState<string>('');
  const [types, setTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [openEditDialog, setOpenEditDialog] = useState<boolean>(false);
  const [editingType, setEditingType] = useState<EditingType>({
    oldType: '',
    newType: '',
  });

  // Chargement des types au démarrage
  useEffect(() => {
    fetchProductTypes();
  }, []);

  // Fonction pour récupérer les types
  const fetchProductTypes = async (): Promise<void> => {
    setLoading(true);
    try {
      const response = await fetch('/api/products/types', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      setTypes(data);
    } catch (error) {
      // Utilisation de type casting pour gérer l'erreur correctement
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError('Erreur de chargement: ' + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour ajouter un type
  const handleAddType = async (): Promise<void> => {
    if (typeName.trim() === '') return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/products/type', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ productType: typeName }),
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      await fetchProductTypes();
      setTypeName('');
    } catch (error) {
      // Gestion d'erreur avec typage correct
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError("Erreur lors de l'ajout: " + errorMessage);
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
    if (editingType.newType.trim() === '') return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/products/type/edit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          oldProductType: editingType.oldType,
          newProductType: editingType.newType,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      await fetchProductTypes();
      closeEditDialog();
    } catch (error) {
      // Gestion d'erreur avec typage correct
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Une erreur inconnue est survenue';
      setError('Erreur lors de la modification: ' + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Ajouter un Type
      </Typography>

      {error && (
        <Typography color="error" gutterBottom>
          {error}
        </Typography>
      )}

      <Box
        sx={{
          backgroundColor: 'primary.main',
          padding: 2,
          borderRadius: 1,
          marginBottom: 3,
          maxWidth: 400,
        }}
      >
        <TextField
          label="Nom du type"
          variant="outlined"
          value={typeName}
          onChange={(e) => setTypeName(e.target.value)}
          fullWidth
          margin="normal"
          sx={{
            backgroundColor: 'white',
            borderRadius: 1,
          }}
        />
        <Button
          variant="contained"
          color="secondary"
          onClick={handleAddType}
          disabled={typeName.trim() === '' || loading}
          sx={{ marginTop: 1 }}
          fullWidth
        >
          {loading ? 'Chargement...' : 'Ajouter'}
        </Button>
      </Box>

      <Box
        sx={{
          backgroundColor: 'white',
          padding: 2,
          borderRadius: 1,
          maxWidth: 400,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Types existants
        </Typography>

        {loading && <Typography>Chargement...</Typography>}
        {!loading && types.length === 0 && (
          <Typography>Aucun type de produit disponible</Typography>
        )}

        <List>
          {types.map((type, index) => (
            <ListItem
              key={index}
              divider={index < types.length - 1}
              secondaryAction={
                <IconButton edge="end" onClick={() => openEdit(type)}>
                  <EditIcon />
                </IconButton>
              }
            >
              <ListItemText primary={type} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Boîte de dialogue pour modifier un type */}
      <Dialog open={openEditDialog} onClose={closeEditDialog}>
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
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog}>Annuler</Button>
          <Button onClick={handleEditType} color="primary">
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AddProductType;
