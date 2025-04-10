import ProductList from '../Products/ProductList';
import { Batche } from '../../types/batcheTypes';
import { useState, useEffect, useContext } from 'react';
import { Box, Tabs, Tab, Container, CircularProgress } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType } from '../../types/batcheTypes';

const ProductPage = () => {
  const { isReady } = useContext<UserContextType>(UserContext);

  const [tabIndex, setTabIndex] = useState(0);
  const [avalableBatchs, setAvalableBatchs] = useState<Batche[]>([]);
  const [soldOutBatchs, setSoldOutBatchs] = useState<Batche[]>([]);
  const [batchs, setBatchs] = useState<Batche[]>([]);
  const { getMyBatches } = useContext<BatchContextType>(BatchContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    getMyBatches('sold_out')
      .then((data) => {
        setSoldOutBatchs(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, []);

  useEffect(() => {
    getMyBatches('available')
      .then((data) => {
        setAvalableBatchs(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, []);

  useEffect(() => {
    getMyBatches('all')
      .then((data) => {
        setBatchs(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, []);

  const handleTabChange = (_event: React.SyntheticEvent, newIndex: number) => {
    setTabIndex(newIndex);
  };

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
    <Box sx={{ width: '100%' }}>
      <Tabs value={tabIndex} onChange={handleTabChange} centered>
        <Tab label="Tous les lots" />
        <Tab label="Passés" />
        <Tab label="En cours de vente" />
      </Tabs>
      <Box sx={{ padding: 2 }}>
        {tabIndex === 0 && <ProductList batches={batchs} />}
        {tabIndex === 1 && <ProductList batches={soldOutBatchs} />}
        {tabIndex === 2 && <ProductList batches={avalableBatchs} />}
      </Box>
    </Box>
  );
};

export default ProductPage;
