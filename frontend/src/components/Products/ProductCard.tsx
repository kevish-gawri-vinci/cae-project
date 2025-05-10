import { Batch } from '../../types/batchTypes';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

interface ProductCardProps {
  batch: Batch;
}

const ProductCardManager: React.FC<ProductCardProps> = ({ batch }) => {
  return (
    <Card
      sx={{
        display: 'flex',
        padding: 2,
        borderRadius: 2,
        boxShadow: 3,
        width: 600,
        height: 180,
        margin: 'auto',
        overflow: 'visible',
        position: 'relative',
      }}
    >
      <CardMedia
        component="img"
        image={batch.photoUrl}
        alt={batch.name}
        sx={{
          width: 200,
          height: 150,
          objectFit: 'cover',
          borderRadius: 2,
        }}
        onError={(e) => {
          e.currentTarget.src = 'https://via.placeholder.com/150';
        }}
      />

      <CardContent sx={{ flex: 1, paddingLeft: 2 }}>
        <Typography variant="h6" component="div" data-testid="product-name">
          {batch.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          data-testid="description"
        >
          {batch.description}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Prix: {batch.unitPrice}€
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', mr: 1 }}>
              quandtité disponible:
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
              {batch.availableQuantity}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
export default ProductCardManager;
