import {
  Box,
  TextField,
  InputAdornment,
  Button,
  Typography,
  Modal,
} from '@mui/material';
import React, { useContext, useState } from 'react';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import GalleryBody from './GalleryBody';
import { PhotoInputContext } from '../../contexts/PhotoInputContext';

const PhotoInputs = () => {
  const { setPhotoFile, setPhotoUrl } = useContext(PhotoInputContext);
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoUrl('');
      setPhotoFile(e.target.files[0]);
    }
  };

  const [openGallery, setOpenGallery] = useState(false);
  const handleGalleryOpen = () => setOpenGallery(true);
  const handleGalleryClose = () => setOpenGallery(false);

  return (
    <>
      <Box sx={{ marginBottom: 2 }}>
        <TextField
          type="file"
          variant="outlined"
          onChange={handleImageChange}
          inputProps={{ accept: 'image/*' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FileUploadOutlinedIcon sx={{ color: 'black' }} />
              </InputAdornment>
            ),
            sx: {
              height: 50,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              '& input::file-selector-button': {
                visibility: 'hidden',
              },
              '& input': {
                position: 'relative',
                color: 'transparent',
                zIndex: 1,
              },
              '& input::before': {
                content: '"TELECHARGER UNE IMAGE"',
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'black',
                pointerEvents: 'none',
                zIndex: 0,
                whiteSpace: 'nowrap',
              },
            },
          }}
          sx={{
            width: '49%',
            cursor: 'pointer',
          }}
        />
        <Button
          color="primary"
          variant="outlined"
          sx={{
            marginLeft: '2%',
            // backgroundColor: 'green',
            height: 50,
            width: '49%',
            justifyContent: 'space-between',
            color: 'black',
            borderColor: '#a2bb8e',
            '&:hover': {
              borderColor: 'black',
            },
          }}
          startIcon={<CameraAltOutlinedIcon />}
          onClick={handleGalleryOpen}
        >
          <Typography sx={{ flexGrow: 1 }}>
            {' '}
            Choisir une photo existante{' '}
          </Typography>
        </Button>
      </Box>
      <Modal
        open={openGallery}
        // onClose={handleGalleryClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        disableEscapeKeyDown
        disableEnforceFocus
      >
        <GalleryBody handleGalleryClose={handleGalleryClose} />
      </Modal>
    </>
  );
};

export default PhotoInputs;
