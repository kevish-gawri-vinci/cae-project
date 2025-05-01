import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Stack,
  Divider,
  Chip,
  Button,
  Modal,
} from '@mui/material';
import { BatchContextType, ProducerBatch } from '../../types/batchTypes';
import { useContext, useState } from 'react';
import CameraswitchIcon from '@mui/icons-material/Cameraswitch';
import PhotoInputs from '../Photo/PhotoInputs';
import { PhotoInputProvider } from '../../contexts/PhotoInputContext';
import { BatchContext } from '../../contexts/BatchContext';

interface ProductCardProps {
  batch: ProducerBatch;
}

const ProductCard: React.FC<ProductCardProps> = ({ batch }) => {
  // const { authenticatedUser } = useContext<UserContextType>(UserContext);
  const { updateImage, uploadNewImage } =
    useContext<BatchContextType>(BatchContext);

  // const handleUploadImage = () => {
  //   if (batch && newImage) {
  //     uploadNewImage(batch.id, newImage).then(() => {
  //       setNewImage(null);
  //       setOpenMenu(false);
  //     });
  //   }
  // };
  // const handleUpdateImage = () => {
  //   if (batch && selectedImage) {
  //     if (selectedImage) {
  //       updateImage(batch.id, selectedImage);
  //       setSelectedImage(null);
  //     }
  //   }
  // };
  const [showImage, setShowImage] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoFile, setPhotoFile] = useState<File | undefined>(undefined);
  const [displayedImage, setDipslayedImage] = useState<File | string>('');
  const [error, setError] = useState<string | null>(null);

  const handleImageSubmit = () => {
    setShowImage(false);
    if (photoUrl.length > 0 && !photoFile) {
      try {
        updateImage(batch.id, photoUrl);
        setDipslayedImage(photoUrl);
      } catch (e) {
        alert(e);
      }
    } else if (photoUrl.length == 0 && photoFile) {
      try {
        uploadNewImage(batch.id, photoFile);
        setDipslayedImage(photoFile);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    } else {
      setError('Erreur lors de la modification de l image');
    }
  };

  const chipStatus = [
    {
      status: 'proposed',
      backgroundColor: 'rgba(223, 223, 0, 0.6)', // jaune pâle
      fontColor: 'black',
      label: 'Proposé',
    },
    {
      status: 'refused',
      backgroundColor: 'rgba(255, 0, 0, 0.6)', // rouge
      fontColor: 'black',
      label: 'Refusé',
    },
    {
      status: 'accepted',
      backgroundColor: 'rgba(255, 165, 0, 0.6)', // orange
      fontColor: 'black',
      label: 'Accepté',
    },
    {
      status: 'available',
      backgroundColor: 'rgba(0, 128, 0, 0.5)', // vert
      fontColor: 'black',
      label: 'En vente',
    },
    {
      status: 'sold_out',
      backgroundColor: 'rgba(128, 128, 128, 0.6)', // gris
      fontColor: 'black',
      label: 'Épuisé',
    },
  ];
  const chipStyle = chipStatus.find((e) => e.status == batch.status);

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
        overflow: 'visible',
        position: 'relative',
        height: 200,
      }}
    >
      <CardMedia
        component="img"
        height="170"
        image={
          displayedImage instanceof File
            ? URL.createObjectURL(displayedImage)
            : displayedImage || batch.photo.url
        }
        alt={batch.product.name}
        sx={{ width: 170, borderRadius: 1 }}
      />

      <CardContent sx={{ flex: 1, padding: 0, paddingLeft: 2, paddingTop: 0 }}>
        <Typography variant="h5" component="div">
          {batch.product.name}{' '}
          <Chip
            label={chipStyle?.label}
            sx={{
              backgroundColor: chipStyle?.backgroundColor,
              color: chipStyle?.fontColor,
              paddingLeft: 'auto',
              paddingRight: 0,
            }}
            variant="outlined"
          />
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {batch.product.description}
        </Typography>
        <Typography variant="h6">
          Prix: {batch.unitPrice.toFixed(2)} €/{batch.product.unit}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: 'solid 1px black',
              padding: 0.5,
              width: 75,
              height: 65,
              borderRadius: 2,
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
              Vendus
            </Typography>
            <Divider
              sx={{ color: 'black', borderColor: 'black', width: '100%' }}
            />
            <Typography sx={{ height: 20, marginTop: 1 }}>
              {batch.soldQuantity}
            </Typography>
          </Stack>
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              margin: 2,
              border: 'solid 1px black',
              padding: 0.5,
              width: 75,
              height: 65,
              borderRadius: 2,
            }}
          >
            <Typography
              variant="caption"
              sx={{ fontWeight: 'bold', height: 20 }}
            >
              Réservés
            </Typography>
            <Divider
              sx={{ color: 'black', borderColor: 'black', width: '100%' }}
            />
            <Typography sx={{ height: 20, marginTop: 1 }}>
              {batch.reservedQuantity}
            </Typography>
          </Stack>
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: 'solid 1px black',
              padding: 0.5,
              width: 75,
              height: 65,
              borderRadius: 2,
            }}
          >
            <Typography
              variant="caption"
              sx={{ fontWeight: 'bold', height: 20 }}
            >
              Disponibles
            </Typography>
            <Divider
              sx={{ color: 'black', borderColor: 'black', width: '100%' }}
            />
            <Typography sx={{ height: 20, marginTop: 1 }}>
              {batch.stock}
            </Typography>
          </Stack>
          {showImage ? (
            <Modal open={showImage} onClose={() => setShowImage(false)}>
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  backgroundColor: 'white',
                  padding: 5,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: 2,
                }}
              >
                <Typography align="center" sx={{ marginBottom: 2 }}>
                  Que souhaitez vous faire ?
                </Typography>
                <PhotoInputProvider
                  photoFile={photoFile}
                  photoUrl={photoUrl}
                  setPhotoUrl={setPhotoUrl}
                  setPhotoFile={setPhotoFile}
                >
                  <PhotoInputs />
                </PhotoInputProvider>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Box
                    display="flex"
                    sx={{
                      border: '2px solid green',
                      borderRadius: 1,
                      // minHeight: '200px',
                      // minWidth: '200px',
                      maxWidth: '600px',
                      maxHeight: '400px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                    }}
                  >
                    <img
                      src={
                        photoUrl.length == 0 && !photoFile
                          ? batch.photo.url
                          : photoFile
                            ? URL.createObjectURL(photoFile)
                            : photoUrl
                      }
                      alt="Selected"
                      style={{
                        // minHeight: '200px',
                        // minWidth: '200px',
                        maxWidth: '600px',
                        maxHeight: '400px',
                      }}
                    />
                  </Box>

                  <Button
                    onClick={handleImageSubmit}
                    sx={{
                      backgroundColor:
                        photoUrl.length == 0 && !photoFile ? 'gray' : 'green',
                      color: 'white',
                      marginLeft: 'auto',
                      marginRight: 0,
                      height: 40,
                      marginTop: 4,
                    }}
                    disabled={photoUrl.length == 0 && !photoFile}
                  >
                    Soumettre
                  </Button>
                  {error && (
                    <Typography
                      variant="caption"
                      color="red"
                      sx={{ marginTop: 2, textAlign: 'center' }}
                    >
                      {error}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Modal>
          ) : (
            <Button
              sx={{
                marginRight: 0,
                marginLeft: 'auto',
                color: 'black',
                borderColor: 'black',
                width: 200,
                height: 65,
              }}
              variant="outlined"
              startIcon={<CameraswitchIcon />}
              onClick={() => setShowImage(true)}
            >
              Modifier l'image
            </Button>
          )}
          <Typography
            sx={{ position: 'absolute', top: 5, right: 5, fontStyle: 'italic' }}
            variant="caption"
          >
            Disponible depuis: {batch.availabilityDate}
          </Typography>
        </Box>

        <Box
          sx={{
            mt: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        ></Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
