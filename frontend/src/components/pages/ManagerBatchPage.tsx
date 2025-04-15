
import { Batch, BatchContextType } from '../../types/batchTypes';
import {  Box, CircularProgress, Container } from '@mui/material';
import ProductCardManager from '../Products/ProductCardManager';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';

const batch1: Batch = {
  id: 1,
  photoUrl: 'https://media.istockphoto.com/id/177246012/fr/photo/pomme-dor.jpg?s=612x612&w=0&k=20&c=Vl5FowaOypEvieeK1bv1txltWzCjcsy9Q3b5LN9GDo8=',
  unitPrice: 10,
  availableQuantity: 100,
  name: 'Batch 1',
  description: 'Description of Batch 1',
  unit: 'kg',
  type: 'Type A',
  company: 'Company A',
};
const batch2: Batch = {
  id: 2,
  photoUrl: 'https://media.istockphoto.com/id/184683518/fr/photo/banane.jpg?s=612x612&w=0&k=20&c=1kPI0OavFVsDHqfXKkX2dHJBpmOlS1axQUYMNRL-j6Y=',
  unitPrice: 20,
  availableQuantity: 50,
  name: 'Batch 2',
  description: 'Description of Batch 2',
  unit: 'kg',
  type: 'Type B',
  company: 'Company B',
};

const ManagerBatchPage = () => {
  const { isReady, authenticatedUser } =
    useContext<UserContextType>(UserContext);
  const { getProposedBatches } =
    useContext<BatchContextType>(BatchContext);
  const [batches, setBatches] = useState<Batch[]>([]);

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
      } else {
        setBatches([batch1, batch2]);
      }
    };
    fetchBatches();
  }, [isReady, getProposedBatches]);

  if (authenticatedUser?.role !== 'manager') {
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
        <h1>Acces refucer</h1>
      </Container>
    );
  }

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
        <ProductCardManager key={batch.id} batch={batch} onRemove={handleRemoveBatch}/>
      ))}
    </Box>
  );
};
export default ManagerBatchPage;
