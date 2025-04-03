import { Batch } from '../../types/basketTypes';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

interface ProductCardProps {
  batch: Batch;
}

const ProductCard: React.FC<ProductCardProps> = ({ batch }) => {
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
      }}
    >
      <CardMedia
        component="img"
        sx={{ width: 155, height: 155, borderRadius: 1 }}
        image={batch.photo.url}
        alt={batch.product.name}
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
              {batch.reserverdQuantity}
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
      </CardContent>
    </Card>
  );
};

export default ProductCard;
