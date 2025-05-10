import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  List,
  ListItem,
  ListItemText,
  IconButton,
  CircularProgress,
  Alert,
  Snackbar,
  Paper,
  Modal,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

const ProductTypeManager = () => {
  const [typeName, setTypeName] = useState('');
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editingType, setEditingType] = useState({ oldType: '', newType: '' });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Fetch existing product types on component mount
  useEffect(() => {
    fetchProductTypes();
  }, []);

  const fetchProductTypes = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/products/types', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch product types');
      }

      const data = await response.json();
      setTypes(data);
    } catch (err) {
      setError('Error fetching product types: ' + err.message);
      console.error(err);
      showSnackbar('Erreur lors du chargement des types', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddType = async () => {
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
        throw new Error('Failed to add product type');
      }

      // Refresh the list after adding
      await fetchProductTypes();
      setTypeName('');
      showSnackbar('Type ajouté avec succès', 'success');
    } catch (err) {
      setError('Error adding product type: ' + err.message);
      console.error(err);
      showSnackbar("Erreur lors de l'ajout du type", 'error');
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (type) => {
    setEditingType({ oldType: type, newType: type });
    setOpenEditModal(true);
  };

  const closeEditModal = () => {
    setOpenEditModal(false);
  };

  const handleEditType = async () => {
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
        throw new Error('Failed to edit product type');
      }

      // Refresh the list after editing
      await fetchProductTypes();
      closeEditModal();
      showSnackbar('Type modifié avec succès', 'success');
    } catch (err) {
      setError('Error editing product type: ' + err.message);
      console.error(err);
      showSnackbar('Erreur lors de la modification du type', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 4,
      }}
    >
      <Typography variant="h4" gutterBottom>
        Gestion des Types de Produits
      </Typography>

      {error && (
        <Alert
          severity="error"
          sx={{ width: '100%', maxWidth: '500px', mb: 2 }}
        >
          {error}
        </Alert>
      )}

      <Paper
        elevation={3}
        sx={{
          width: '100%',
          maxWidth: '500px',
          mb: 4,
          p: 3,
          backgroundColor: 'primary.main',
          color: 'secondary',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Ajouter un type
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Nom du type"
            variant="outlined"
            value={typeName}
            onChange={(e) => setTypeName(e.target.value)}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: 'secondary.main',
                },
                '&:hover fieldset': {
                  borderColor: 'secondary.main',
                },
              },
              '& .MuiInputLabel-root': {
                color: 'secondary.main',
              },
              '& .MuiInputBase-input': {
                color: 'secondary.main',
              },
            }}
          />
          <Button
            variant="contained"
            color="secondary"
            onClick={handleAddType}
            disabled={typeName.trim() === '' || loading}
            startIcon={
              loading ? <CircularProgress size={20} color="inherit" /> : null
            }
          >
            {loading ? 'Chargement...' : 'Ajouter'}
          </Button>
        </Stack>
      </Paper>

      <Paper
        elevation={3}
        sx={{
          width: '100%',
          maxWidth: '500px',
          p: 3,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Types de produits existants
        </Typography>
        {loading && (
          <Box display="flex" justifyContent="center" my={2}>
            <CircularProgress />
          </Box>
        )}
        {!loading && types.length === 0 && (
          <Typography color="textSecondary" align="center" py={2}>
            Aucun type de produit disponible
          </Typography>
        )}
        <List>
          {types.map((type, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton edge="end" onClick={() => openEdit(type)}>
                  <EditIcon />
                </IconButton>
              }
              divider={index < types.length - 1}
            >
              <ListItemText primary={type} />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Edit Modal (replacing Dialog) */}
      <Modal
        open={openEditModal}
        onClose={closeEditModal}
        aria-labelledby="edit-type-modal"
        aria-describedby="modal-to-edit-product-type"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 1,
          }}
        >
          <Typography variant="h6" component="h2" mb={2}>
            Modifier le type
          </Typography>
          <Typography variant="body1" mb={2}>
            Entrez le nouveau nom pour le type "{editingType.oldType}"
          </Typography>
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
            sx={{ mb: 3 }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={closeEditModal}>Annuler</Button>
            <Button
              onClick={handleEditType}
              disabled={loading || editingType.newType.trim() === ''}
              color="primary"
              variant="contained"
            >
              {loading ? <CircularProgress size={24} /> : 'Enregistrer'}
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductTypeManager;
