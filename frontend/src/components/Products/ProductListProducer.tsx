import { Box } from '@mui/material';
import ProductCard from './ProductCardProducer';
import { ProducerBatch } from '../../types/batchTypes';

interface ProductListProps {
  batches: ProducerBatch[];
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
      {batches.map((batch) => (
        <ProductCard key={batch.id} batch={batch} />
      ))}
    </Box>
  );
};
export default ProductList;
