import {
  getMyBatches,
  getMyBatchesAvalable,
  getMyBatchesSoldOut,
} from '../../models/BatchModel';
import ProductList from '../Products/ProductList';
import { Batch } from '../../types/basketTypes';
import { useState, useEffect, useContext } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { UserContext } from '../../contexts/UserContext';

const ProductPage = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [avalableBatchs, setAvailableBatches] = useState<Batch[]>([]);
  const [soldOutBatchs, setSoldOutBatchs] = useState<Batch[]>([]);
  const [batchs, setBatchs] = useState<Batch[]>([]);
  const { authenticatedUser } = useContext(UserContext);

  useEffect(() => {
    getMyBatchesSoldOut(authenticatedUser?.token || '')
      .then((data) => {
        setSoldOutBatchs(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [authenticatedUser?.token]);

  useEffect(() => {
    getMyBatchesAvalable(authenticatedUser?.token || '')
      .then((data) => {
        setAvailableBatches(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [authenticatedUser?.token]);

  useEffect(() => {
    getMyBatches(authenticatedUser?.token || '')
      .then((data) => {
        setBatchs(data);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
      });
  }, [authenticatedUser?.token]);

  const handleTabChange = (_event: React.SyntheticEvent, newIndex: number) => {
    setTabIndex(newIndex);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs value={tabIndex} onChange={handleTabChange} centered>
        <Tab label="Tous les lots" />
        <Tab label="Passés" />
        <Tab label="En cours de vente" />
      </Tabs>
      <Box sx={{ padding: 2 }}>
        {tabIndex === 0 && <ProductList batchs={batchs} />}
        {tabIndex === 1 && <ProductList batchs={soldOutBatchs} />}
        {tabIndex === 2 && <ProductList batchs={avalableBatchs} />}
      </Box>
    </Box>
  );
};

export default ProductPage;
