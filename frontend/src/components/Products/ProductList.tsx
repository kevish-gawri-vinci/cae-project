import { Box } from '@mui/material';
import { Batch } from '../../types/basketTypes';
import ProductCard from './ProductCard';

interface ProductListProps {
  batchs: Batch[];
}

const ProductList: React.FC<ProductListProps> = ({ batchs }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {batchs.map((batch) => (
        <ProductCard key={batch.id} batch={batch} />
      ))}
    </Box>
  );
};
export default ProductList;
