import { Batch, BatchContextType } from '../../types/batchTypes';
import { Box, CircularProgress, Container } from '@mui/material';
import ProductCardManager from '../Products/ProductCardManager';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';

const ManagerBatchPage = () => {
  const { isReady } = useContext<UserContextType>(UserContext);
  const [batches, setBatches] = useState<Batch[]>([]);
  const { getProposedBatches } = useContext<BatchContextType>(BatchContext);

  const handleRemoveBatch = (id: number) => {
    setBatches((prevBatches) => prevBatches.filter((batch) => batch.id !== id));
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    const fetchBatches = async () => {
      const allBatches = await getProposedBatches();
      if (allBatches) {
        setBatches(allBatches);
      }
    };
    fetchBatches();
  }, [isReady, getProposedBatches]);

  if (loading) {
    return (
      <Container
        maxWidth="sm"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '300px',
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {batches.map((batch) => (
        <Box
          key={batch.id}
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 4,
            width: '100%',
            transition: 'all 0.3s ease',
          }}
        >
          <Box sx={{ flex: 2 }}>
            <ProductCardManager
              batch={batch}
              handleRemoveBatch={handleRemoveBatch}
            />
          </Box>
        </Box>
      ))}
    </Container>
  );
};
export default ManagerBatchPage;
