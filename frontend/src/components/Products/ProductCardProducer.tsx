import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import { useState } from 'react';
import { ProducerBatch } from '../../types/batchTypes';
import ImageEditor from './ImageEditor'; // Vérifie que le chemin est correct

interface ProductCardProps {
  batch: ProducerBatch;
}

const ProductCard: React.FC<ProductCardProps> = ({ batch }) => {
  const [imageToDisplay, setImageToDisplay] = useState<string>(
    batch.photo.url || ''
  );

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
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image={imageToDisplay}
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
              réservation en cours:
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

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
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
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <ImageEditor
            batchId={batch.id}
            productName={batch.product.name}
            onUpdate={setImageToDisplay}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
