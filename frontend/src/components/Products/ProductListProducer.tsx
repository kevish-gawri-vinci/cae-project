import { Box } from '@mui/material';
import ProductCard from './ProductCardProducer';
import { Batche } from '../../types/batcheTypes';

interface ProductListProps {
  batches: Batche[];
}

const ProductList: React.FC<ProductListProps> = ({ batches }) => {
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
      {batches.map((batche) => (
        <ProductCard key={batche.id} batch={batche} />
      ))}
    </Box>
  );
};
export default ProductList;
