import {
    getMyBatches,
  getMyBatchesAvalable,
  getMyBatchesSoldOut,
} from '../../models/BatchModel';
import ProductList from '../Products/ProductList';
import { Batch } from '../../types/basketTypes';
import { useState, useEffect } from 'react';
import { Box, Tabs, Tab } from '@mui/material';

const batch1: Batch = {
  id: 1,
  product: {
    name: 'Carottes vide',
    description: 'Carottes croquantes parfaites pour vos repas.',
    unit: 'kg',
    type: 'Légume',
  },
  unitPrice: 2.0,
  availabilityDate: '2025-04-12',
  photo: {
    id: '1',
    url: 'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  stock: 0,
  soldQuantity: 10,
  reserverdQuantity: 0,
  status: 'sold_out',
};
const batch2: Batch = {
  id: 2,
  product: {
    name: 'Carottes en stock',
    description: 'Carottes croquantes parfaites pour vos repas.',
    unit: 'kg',
    type: 'Légume',
  },
  unitPrice: 2.0,
  availabilityDate: '2025-04-12',
  photo: {
    id: '2',
    url: 'https://plus.unsplash.com/premium_photo-1669652909008-d504f70b8129?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  stock: 30,
  soldQuantity: 10,
  reserverdQuantity: 3,
  status: 'avalable',
};

const ProductPage = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [avalableBatchs, setAvalableBatchs] = useState<Batch[]>([]);
  const [soldOutBatchs, setSoldOutBatchs] = useState<Batch[]>([]);
  const [batchs, setBatchs] = useState<Batch[]>([]);

  useEffect(() => {
    getMyBatchesSoldOut()
      .then((data) => {
        setSoldOutBatchs(data.length ? data : [batch1, batch2]);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
        setSoldOutBatchs([batch1, batch2]);
      });
  }, []);

  useEffect(() => {
    getMyBatchesAvalable()
      .then((data) => {
        setAvalableBatchs(data.length ? data : [batch1, batch2]);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
        setAvalableBatchs([batch1, batch2]);
      });
  }, []);

  useEffect(() => {
    getMyBatches()
      .then((data) => {
        setAvalableBatchs(data.length ? data : [batch1, batch2]);
      })
      .catch((error) => {
        console.error('Error fetching batches:', error);
        setBatchs([batch1, batch2]);
      });
  }, []);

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
        {tabIndex === 1 && <ProductList batchs={avalableBatchs} />}
        {tabIndex === 2 && <ProductList batchs={soldOutBatchs} />}
      </Box>
    </Box>
  );
};

export default ProductPage;
