import React, { useState } from 'react';
import { Batch, Photo } from '../../types/basketTypes';
import {
  // getAllImages,
  // getMyBatchesById,
  updateImage,
  uploadNewImage,
} from '../../models/BatchModel';
// import CircularProgress from '@mui/material/CircularProgress/CircularProgress';
import {
  // Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  ClickAwayListener,
  ImageList,
  ImageListItem,
  Popover,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

const ProductById: React.FC = () => {
  // const { id } = useParams<{ id: string }>();

  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<Photo | null>(null);
  const [newImage, setNewImage] = useState<File | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [openPopover, setOpenPopover] = useState(false);

  const batchTest: Batch = {
    id: 1,
    product: {
      name: 'Carottes',
      description: 'Carottes croquantes parfaites pour vos repas.',
      unit: 'kg',
      type: 'Légume',
    },
    unitPrice: 2.0,
    availabilityDate: '2025-04-12',
    photo: {
      id: '1',
      url: 'https://img.freepik.com/photos-gratuite/carottes_23-2148173936.jpg?ga=GA1.1.298990141.1732294895&semt=ais_hybrid',
    },
    stock: 0,
    soldQuantity: 10,
    reserverdQuantity: 0,
    status: 'sold_out',
  };
  const [batch] = useState<Batch | null>(batchTest);

  const lestPhotosTest: Photo[] = [
    {
      id: '3',
      url: 'https://img.freepik.com/photos-gratuite/carottes-biologiques-fraichement-cueillies-ferme-planche-decouper-bois-lumiere-du-soleil-vue-dessus-copie-espace-preparer-plat_166373-3504.jpg?ga=GA1.1.298990141.1732294895&semt=ais_hybrid',
    },
    {
      id: '4',
      url: 'https://img.freepik.com/photos-premium/carottes-laides-aux-formes-inhabituelles_124595-236.jpg?ga=GA1.1.298990141.1732294895&semt=ais_hybrid',
    },
    {
      id: '5',
      url: 'https://img.freepik.com/photos-gratuite/vue-carottes-hachees-dans-plaque-patisserie_23-2150316430.jpg?ga=GA1.1.298990141.1732294895&semt=ais_hybrid',
    },
  ];
  const [listImages] = useState<Photo[]>(lestPhotosTest);
  // const batchTest: Batch = {
  /*
  useEffect(() => {
    if (id) {
      setLoading(true);
      getMyBatchesById(id)
        .then((data) => setBatch(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      getAllImages(id)
        .then((data) => setListImages(data))
        .catch((err) => setError(err.message));
    }
  }, []);
*/

  const handleClick = () => {
    setOpenMenu(true);
    setOpenPopover(false);
  };
  const handleClickAway = () => {
    setOpenMenu(false);
    setOpenPopover(false);
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewImage(e.target.files[0]);
      setSelectedImage(null);
    }
  };

  const handleOpenPopover = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopover(true);
  };

  const handleClosePopover = () => {
    setOpenPopover(false);
  };

  const handleSelectImage = (image: Photo) => {
    setSelectedImage(image);
    setNewImage(null);
    setOpenPopover(false);
  };

  const handleUploadImage = () => {
    if (batch && newImage) {
      uploadNewImage(batch.id, newImage);
    }
  };
  const handleUpdateImage = () => {
    if (batch && selectedImage) {
      updateImage(batch.id.toString(), selectedImage);
    }
  };

  // if (loading) return <CircularProgress />;
  // if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <>
      <Card sx={{ maxWidth: 800, mx: 'auto', mt: 4, p: 2, boxShadow: 3 }}>
        {batch && (
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }}>
            {/* Image */}
            <CardMedia
              component="img"
              height="140"
              image={selectedImage?.url || batch.photo.url}
              alt={batch.product.name}
              sx={{ width: 150 }}
            />

            {/* Popover pour choisir une image */}
            <Popover
              open={openPopover}
              anchorEl={anchorEl}
              onClose={handleClosePopover}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
            >
              <Box sx={{ p: 2 }}>
                <ImageList
                  sx={{ width: 500, height: 450 }}
                  cols={3}
                  rowHeight={150}
                >
                  {listImages.map((item) => (
                    <ImageListItem
                      key={item.id}
                      onClick={() => handleSelectImage(item)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <img
                        srcSet={item.url}
                        src={item.url}
                        alt={item.id}
                        loading="lazy"
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
              </Box>
            </Popover>

            {/* Infos produit */}
            <CardContent>
              <Stack spacing={1}>
                <Typography variant="h5">{batch.product.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {batch.product.description}
                </Typography>
                <Typography variant="subtitle1" color="primary">
                  Prix : {batch.unitPrice}€
                </Typography>
                <Typography variant="body2">Stock : {batch.stock}</Typography>
                <Typography variant="body2">
                  Réservé : {batch.reserverdQuantity}
                </Typography>
                <Typography variant="body2">Statut : {batch.status}</Typography>
              </Stack>
            </CardContent>
            <Box sx={{ mt: 2, width: '100%' }}>
              <ClickAwayListener onClickAway={handleClickAway}>
                <Box sx={{ position: 'relative' }}>
                  <Button variant="contained" onClick={handleClick}>
                    Modifier image
                  </Button>
                  {openMenu && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 40,
                        left: 0,
                        zIndex: 10,
                        bgcolor: 'white',
                        p: 2,
                        boxShadow: 3,
                        width: '100%',
                        borderRadius: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <TextField
                        fullWidth
                        id="image"
                        name="image"
                        type="file"
                        slotProps={{ htmlInput: { accept: 'image/*' } }}
                        variant="outlined"
                        required
                        color="primary"
                        onChange={handleImageChange}
                      />
                      <Button variant="outlined" onClick={handleOpenPopover}>
                        Choisir une image
                      </Button>
                    </Box>
                  )}
                </Box>
              </ClickAwayListener>
              <Button
                variant="contained"
                onClick={newImage ? handleUploadImage : handleUpdateImage}
                disabled={!newImage && !selectedImage}
                fullWidth
              >
                {newImage ? 'Uploader Image' : 'Mettre à jour Image'}
              </Button>
            </Box>
          </Box>
        )}
      </Card>
    </>
  );
};

export default ProductById;
