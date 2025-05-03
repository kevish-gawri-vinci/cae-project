import { Box, Container, Paper, Typography } from '@mui/material';
import ProductCard from './ProductCardProducer';
import { ProducerBatch } from '../../types/batchTypes';
import { useEffect, useState } from 'react';
import InventoryIcon from '@mui/icons-material/Inventory';

interface ProductListProps {
  batches: ProducerBatch[];
  isSortByAsc: boolean;
  sortingParam: string;
}

const ProductList: React.FC<ProductListProps> = ({
  batches,
  isSortByAsc,
  sortingParam,
}) => {
  const [sortedBatches, setSortedBatches] = useState<ProducerBatch[]>(batches);

  useEffect(() => {
    setSortedBatches(sortBatches(batches, sortingParam, isSortByAsc));
  }, [sortingParam, isSortByAsc, batches]);

  if (batches.length == 0) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          <InventoryIcon color="disabled" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Aucun lot trouvé
          </Typography>
        </Paper>
      </Container>
    );
  }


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
      {sortedBatches.map((batch) => (
        <ProductCard key={batch.id} batch={batch} />
      ))}
    </Box>
  );
};

function sortBatches(batches: ProducerBatch[], param: string, isAsc: boolean) {
  if (param === 'price') {
    if (isAsc) {
      return [...batches].sort((a, b) => a.unitPrice - b.unitPrice);
    } else {
      return [...batches].sort((a, b) => b.unitPrice - a.unitPrice);
    }
  } else if (param === 'sold') {
    if (isAsc) {
      return [...batches].sort((a, b) => a.soldQuantity - b.soldQuantity);
    } else {
      return [...batches].sort((a, b) => b.soldQuantity - a.soldQuantity);
    }
  } else if (param === 'available') {
    if (isAsc) {
      return [...batches].sort((a, b) => a.stock - b.stock);
    } else {
      return [...batches].sort((a, b) => b.stock - a.stock);
    }
  } else if (param === 'reserved') {
    if (isAsc) {
      return [...batches].sort(
        (a, b) => a.reservedQuantity - b.reservedQuantity,
      );
    } else {
      return [...batches].sort(
        (a, b) => b.reservedQuantity - a.reservedQuantity,
      );
    }
  } else if (param === 'date') {
    if (isAsc) {
      return [...batches].sort(
        (a, b) =>
          new Date(a.availabilityDate).getTime() -
          new Date(b.availabilityDate).getTime(),
      );
    } else {
      return [...batches].sort(
        (a, b) =>
          new Date(b.availabilityDate).getTime() -
          new Date(a.availabilityDate).getTime(),
      );
    }
  }
  return batches;
}

export default ProductList;
