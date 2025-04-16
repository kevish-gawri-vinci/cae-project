import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  ImageListItem,
  ImageList,
  Popover,
  Button,
  ClickAwayListener,
  TextField,
} from '@mui/material';
import { useContext, useState } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType, ProducerBatch } from '../../types/batchTypes';

interface ProductCardProps {
  batch: ProducerBatch;
}

const ProductCard: React.FC<ProductCardProps> = ({ batch }) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const { getAllImages, updateImage, uploadNewImage } =
    useContext<BatchContextType>(BatchContext);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [newImage, setNewImage] = useState<File | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [openPopover, setOpenPopover] = useState(false);
  const [listImages, setListImages] = useState<string[]>([]);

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
    if (batch && authenticatedUser) {
      getAllImages(batch.product.name)
        .then((data: string[]) => setListImages(data))
        .catch((err: unknown) => console.error(err));
    }
  };

  const handleClosePopover = () => {
    setOpenPopover(false);
  };

  const handleSelectImage = (image: string) => {
    setSelectedImage(image);
    setNewImage(null);
    setOpenPopover(false);
  };

  const handleUploadImage = () => {
    if (batch && newImage) {
      uploadNewImage(batch.id, newImage).then(() => {
        setNewImage(null);
        setOpenMenu(false);
      });
    }
  };
  const handleUpdateImage = () => {
    if (batch && selectedImage) {
      if (selectedImage) {
        updateImage(batch.id, selectedImage);
        setSelectedImage(null);
      }
    }
  };

  return (
    <Card
      sx={{
        display: 'flex',
        padding: 2,
        borderRadius: 2,
        boxShadow: 3,
        width: '80%',
        maxWidth: 1000,
        margin: 'auto',
        overflow: 'visible', // Permet au menu de dépasser
        position: 'relative', // Assure que le menu est bien relatif au Card
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image={selectedImage || batch.photo.url}
        alt={batch.product.name}
        sx={{ width: 150 }}
      />

      <CardContent sx={{ flex: 1, paddingLeft: 2 }}>
        <Typography variant="h6" component="div">
          {batch.product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {batch.product.description}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Prix: {batch.unitPrice}€
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', mr: 1 }}>
              vendus:
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 'bold',
                bgcolor: 'primary.main',
                color: 'black',
                borderRadius: 1,
                padding: 0.5,
              }}
            >
              {batch.soldQuantity}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', mr: 1 }}>
              reservation en cours:
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 'bold',
                bgcolor: 'primary.main',
                color: 'black',
                borderRadius: 1,
                padding: 0.5,
              }}
            >
              {batch.reservedQuantity}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
            <Typography variant="caption" sx={{ fontWeight: 'normal', mr: 1 }}>
              restants:
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 'bold',
                bgcolor: 'primary.main',
                color: 'black',
                borderRadius: 1,
                padding: 0.5,
              }}
            >
              {batch.stock}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            mt: 2,
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <ClickAwayListener onClickAway={handleClickAway}>
            <Box sx={{ position: 'relative' }}>
              <Button variant="contained" onClick={handleClick}>
                Modifier image
              </Button>
              {openMenu && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    zIndex: 10,
                    bgcolor: 'white',
                    p: 2,
                    boxShadow: 3,
                    width: '100%',
                    minWidth: 350,
                    minHeight: 120,
                    borderRadius: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                    overflow: 'visible',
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
                  <Button
                    variant="outlined"
                    onClick={handleOpenPopover}
                    sx={{
                      color: 'black',
                      borderColor: 'red', // Choisis la couleur que tu souhaites
                    }}
                  >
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
      </CardContent>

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
          <ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={150}>
            {listImages.length > 0 ? (
              listImages.map((item) => (
                <ImageListItem
                  key={item}
                  onClick={() => handleSelectImage(item)}
                  sx={{ cursor: 'pointer' }}
                >
                  <img srcSet={item} src={item} loading="lazy" />
                </ImageListItem>
              ))
            ) : (
              <Typography>Aucune photo trouvée</Typography>
            )}
          </ImageList>
        </Box>
      </Popover>
    </Card>
  );
};

export default ProductCard;
