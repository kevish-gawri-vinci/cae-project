import {
  Box,
  Button,
  ClickAwayListener,
  Popover,
  TextField,
  ImageList,
  ImageListItem,
} from '@mui/material';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import { useState, useContext, useEffect } from 'react';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType, Photo } from '../../types/batchTypes';

interface ImageEditorProps {
  batchId: number;
  productName: string;
  onUpdate: (url: string) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({
  batchId,
  productName,
  onUpdate,
}) => {
  const { getAllImages, updateImage, uploadNewImage } =
    useContext<BatchContextType>(BatchContext);

  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [openPopover, setOpenPopover] = useState(false);
  const [newImage, setNewImage] = useState<Photo | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [listImages, setListImages] = useState<string[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleClick = () => {
    setOpenMenu(true);
    setOpenPopover(false);
  };

  const handleClickAway = () => {
    setOpenMenu(false);
    setOpenPopover(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      const photo: Photo = {
        url: previewUrl,
        imageFile: file,
      };
      setNewImage(photo);
      setSelectedImage(null);
    }
  };

  const handleOpenPopover = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopover(true);
    getAllImages(productName)
      .then((data: string[]) => setListImages(data))
      .catch((err: unknown) => console.error(err));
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
    if (newImage) {
      uploadNewImage(batchId, newImage);
      if (newImage.imageFile) {
        onUpdate(URL.createObjectURL(newImage.imageFile));
      }
      setOpenMenu(false);
      setSnackbarOpen(true);
    }
  };

  const handleUpdateImage = () => {
    if (selectedImage) {
      updateImage(batchId, { url: selectedImage, imageFile: undefined });
      onUpdate(selectedImage);
      setOpenMenu(false);
      setSnackbarOpen(true);
    }
  };

  useEffect(() => {
    return () => {
      if (newImage?.url) {
        URL.revokeObjectURL(newImage.url);
      }
    };
  }, [newImage]);

  return (
    <>
      <ClickAwayListener onClickAway={handleClickAway}>
        <Box sx={{ position: 'relative' }}>
          <Button
            variant="outlined"
            onClick={handleClick}
            sx={{ color: 'black' }}
          >
            Modifier image
          </Button>
          <Button
            variant="contained"
            onClick={newImage ? handleUploadImage : handleUpdateImage}
            disabled={!newImage && !selectedImage}
          >
            {newImage ? 'Uploader Image' : 'Mettre à jour Image'}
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
                width: 400,
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <TextField
                fullWidth
                type="file"
                onChange={handleImageChange}
                slotProps={{ htmlInput: { accept: 'image/*' } }}
              />
              <Button
                variant="outlined"
                onClick={handleOpenPopover}
                sx={{ borderColor: 'red', color: 'black' }}
              >
                Choisir une image
              </Button>
            </Box>
          )}
        </Box>
      </ClickAwayListener>

      <Popover
        open={openPopover}
        anchorEl={anchorEl}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Box sx={{ p: 2 }}>
          <ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={150}>
            {listImages.map((item) => (
              <ImageListItem
                key={item}
                onClick={() => handleSelectImage(item)}
                sx={{
                  cursor: 'pointer',
                  border: selectedImage === item ? '2px solid green' : 'none',
                }}
              >
                <img src={item} alt="image produit" loading="lazy" />
              </ImageListItem>
            ))}
          </ImageList>
        </Box>
      </Popover>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSnackbarOpen(false)}
        >
          Image mise à jour avec succès !
        </Alert>
      </Snackbar>
    </>
  );
};

export default ImageEditor;
