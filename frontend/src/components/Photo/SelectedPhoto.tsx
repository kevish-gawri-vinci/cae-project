import {
  Button,
  Typography,
  Box,
  ImageListItem,
  Stack,
  Alert,
} from '@mui/material';
import { useContext, useState } from 'react';
import PreviewIcon from '@mui/icons-material/Preview';
import PhotoInputs from './PhotoInputs';
import CloseIcon from '@mui/icons-material/Close';
import { PhotoInputContext } from '../../contexts/PhotoInputContext';

const SelectedPhoto = () => {
  const { photoUrl, photoFile } = useContext(PhotoInputContext);
  const [errorMessage, setErrorMessage] = useState('');
  if (!photoUrl && !photoFile) {
    setErrorMessage("SelectedPhoto component: il manque l'image");
  }
  if (photoUrl && photoFile) {
    setErrorMessage(
      'Vous ne pouvez pas uploader une nouvelle image et choisir une existante en même temps',
    );
  }

  const [showImage, setShowImage] = useState(false);
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        maxHeight: '15%',
      }}
    >
      {showImage ? (
        <Box
          sx={{
            border: '2px solid black',
            borderRadius: 1,
            padding: 2,
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <CloseIcon
            sx={{ justifySelf: 'end', marginLeft: 'auto', marginRight: 0 }}
            onClick={() => setShowImage(false)}
          />
          <ImageListItem>
            <img
              src={photoFile ? URL.createObjectURL(photoFile) : photoUrl}
              alt="Selected"
              style={{
                maxWidth: '80%',
                maxHeight: '80%',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            />
          </ImageListItem>
          <Stack>
            <Typography align="center" sx={{ marginBottom: 1 }}>
              Voulez-vous changer la photo ?
            </Typography>
            <PhotoInputs />
            {errorMessage.length == 0 ? (
              <></>
            ) : (
              <Alert severity="error">{errorMessage}</Alert>
            )}
          </Stack>
        </Box>
      ) : (
        <Button
          color="primary"
          variant="outlined"
          sx={{
            // backgroundColor: 'green',
            height: 50,
            width: '48%',
            justifyContent: 'center',
            color: 'black',
            borderColor: '#a2bb8e',
            '&:hover': {
              borderColor: 'black',
            },
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
          onClick={() => setShowImage(true)}
        >
          <PreviewIcon />
          <Typography margin={2}>Voir l'image</Typography>
        </Button>
      )}
    </Box>
  );
};

export default SelectedPhoto;
