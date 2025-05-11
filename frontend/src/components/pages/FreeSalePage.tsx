import {
  Container,
  Typography,
  CircularProgress,
  Alert,
  Grid,
} from '@mui/material';
import { useEffect, useState, useContext } from 'react';
import { Batch } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType } from '../../types/batchTypes';
import FreeSaleBasketPop from '../FreeSale/FreeSaleBasketPop';
import { SaleLine } from '../../types/basketTypes';
import ProductCard from '../FreeSale/ProductCard';

const FreeSalePage = () => {
  const { getAllbatches } = useContext<BatchContextType>(BatchContext);

  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [saleLines, setSaleLines] = useState<SaleLine[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllbatches();
        setBatches(data);
      } catch (e) {
        setError('Erreur lors du chargement des lots disponibles');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getAllbatches]);

  const handleAddToBasket = (batchId: number, quantity: number) => {
    if (quantity <= 0) {
      setError('Veuillez entrer une quantité positive');
      return;
    }

    const existingSale = saleLines.find((s) => s.batchId === batchId);

    if (existingSale) {
      const updatedSales = saleLines.map((s) =>
        s.batchId === batchId
          ? {
              ...s,
              quantity: s.quantity + quantity,
            }
          : s,
      );
      setSaleLines(updatedSales);
    } else {
      setSaleLines([
        ...saleLines,
        {
          batchId,
          quantity,
        },
      ]);
    }
  };

  if (loading) {
    return (
      <Container sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 10 }}>
      <Typography variant="h4" gutterBottom>
        Vente libre
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2}>
        {batches.map((batch) => (
          <Grid item xs={12} sm={6} key={batch.id}>
            <ProductCard batch={batch} handleAddToBasket={handleAddToBasket} />
          </Grid>
        ))}
      </Grid>
      <FreeSaleBasketPop
        saleLines={saleLines}
        batches={batches}
        setSaleLines={setSaleLines}
      />
    </Container>
  );
};

export default FreeSalePage;
