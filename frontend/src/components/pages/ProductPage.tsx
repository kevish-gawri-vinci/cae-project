import ProductList from '../Products/ProductListProducer';
import { useState, useEffect, useContext } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Container,
  CircularProgress,
  Select,
  MenuItem,
  Typography,
  Button,
  SelectChangeEvent,
} from '@mui/material';
import { UserContext } from '../../contexts/UserContext';
import { UserContextType } from '../../types/types';
import { BatchContext } from '../../contexts/BatchContext';
import { BatchContextType, ProducerBatch } from '../../types/batchTypes';
import SwapVertOutlinedIcon from '@mui/icons-material/SwapVertOutlined';
import FilterListIcon from '@mui/icons-material/FilterList';

const ProductPage = () => {
  const { isReady } = useContext<UserContextType>(UserContext);

  const [tabIndex, setTabIndex] = useState(0);
  const [availablebatches, setAvailablebatches] = useState<ProducerBatch[]>([]);
  const [soldOutbatches, setSoldOutbatches] = useState<ProducerBatch[]>([]);
  const [batches, setbatches] = useState<ProducerBatch[]>([]);
  const { getMybatches } = useContext<BatchContextType>(BatchContext);
  const [loading, setLoading] = useState(true);
  const [isSortByAsc, setIsSortByAsc] = useState(false);
  const [order, setOrder] = useState('date');

  const handleOrderChange = (event: SelectChangeEvent) => {
    setOrder(event.target.value as string);
  };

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
      <Box
        sx={{
          position: 'absolute',
          marginRight: 0,
          marginLeft: 'auto',
          right: 10,
          top: 150,
        }}
        id="sorting-section"
      >
        <Select
          value={order}
          onChange={handleOrderChange}
          IconComponent={() => <FilterListIcon sx={{ width: 30 }} />}
          sx={{ paddingRight: 1, width: 200 }}
        >
          <MenuItem value="date">Date de dispo</MenuItem>
          <MenuItem value="available">Q. disponible</MenuItem>
          <MenuItem value="reserved">Q. réservée</MenuItem>
          <MenuItem value="sold">Q. vendue</MenuItem>
          <MenuItem value="price">Prix</MenuItem>
        </Select>
        <Button
          sx={{
            border: '2px solid black',
            height: 55,
            borderRadius: 1,
            marginLeft: 2,
          }}
          onClick={() => setIsSortByAsc(!isSortByAsc)}
        >
          <SwapVertOutlinedIcon sx={{ color: 'black' }} />
        </Button>
      </Box>
      <Box sx={{ padding: 2 }}>
        {tabIndex === 0 && (
          <ProductList
            batches={batches}
            isSortByAsc={isSortByAsc}
            sortingParam={order}
          />
        )}
        {tabIndex === 1 && (
          <ProductList
            batches={soldOutbatches}
            isSortByAsc={isSortByAsc}
            sortingParam={order}
          />
        )}
        {tabIndex === 2 && (
          <ProductList
            batches={availablebatches}
            isSortByAsc={isSortByAsc}
            sortingParam={order}
          />
        )}
      </Box>
    </Box>
  );
};

export default ProductPage;
