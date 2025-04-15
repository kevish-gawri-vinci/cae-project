import ProductList from '../Products/ProductListProducer';
import { useState, useEffect, useContext } from 'react';
import { Box, Tabs, Tab, Container, CircularProgress } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType, ProducerBatch } from '../../types/batchTypes';

const ProductPage = () => {
  const { isReady } = useContext<UserContextType>(UserContext);

  const [tabIndex, setTabIndex] = useState(0);
  const [availablebatches, setAvailablebatches] = useState<ProducerBatch[]>([]);
  const [soldOutbatches, setSoldOutbatches] = useState<ProducerBatch[]>([]);
  const [batches, setbatches] = useState<ProducerBatch[]>([]);
  const { getMybatches } = useContext<BatchContextType>(BatchContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [isReady]);

  useEffect(() => {
    getMybatches('past')
      .then((data) => {
        setSoldOutbatches(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [getMybatches]);

  useEffect(() => {
    getMybatches('active')
      .then((data) => {
        setAvailablebatches(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [getMybatches]);

  useEffect(() => {
    getMybatches('all')
      .then((data) => {
        setbatches(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [getMybatches]);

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
        {tabIndex === 0 && <ProductList batches={batches} />}
        {tabIndex === 1 && <ProductList batches={soldOutbatches} />}
        {tabIndex === 2 && <ProductList batches={availablebatches} />}
      </Box>
    </Box>
  );
};

export default ProductPage;
