import React, { useContext, useState } from 'react';
import {
  Box,
  Select,
  MenuItem,
  Button,
  SelectChangeEvent,
  Autocomplete,
  TextField,
  Container,
  Paper,
  Typography,
} from '@mui/material';
import { Product, ProductSales } from '../../types/batchTypes';
import { BatchContext } from '../../contexts/BatchContext';
import YearOneProductStats from '../Dashboard/YearOneProductStats';
import AllTimeOneProductStats from '../Dashboard/AllTimeOneProductStats';
import TableViewIcon from '@mui/icons-material/TableView';

const SalesDashboard: React.FC = () => {
  const { getSales, fetchProductsByName } = useContext(BatchContext);
  const [data, setData] = useState<ProductSales | undefined>(undefined);
  const [year, setYear] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [productId, setProductId] = useState<number | undefined>(undefined);
  const [appliedYear, setAppliedYear] = useState(0);
  const [appliedProductId, setAppliedProductId] = useState<number | undefined>(
    undefined,
  );

  const handleYearSelect = (event: SelectChangeEvent) => {
    setYear(parseInt(event.target.value));
  };

  const handleApply = async () => {
    setAppliedYear(year);
    setAppliedProductId(productId);
    const result = await getSales(productId, year);
    setData(result);
  };

  return (
    <Box p={4}>
      {/* Filtres */}
      <Box width="100%" display="flex" justifyContent={'space-around'} mb={5}>
        <Box width="40%">
          <Autocomplete
            options={products}
            onInputChange={(_event, newInputValue) => {
              console.log('Search input ' + newInputValue);
              setSearchInput(newInputValue);
              setTimeout(async () => {
                const response = await fetchProductsByName(searchInput);
                console.log(products);
                setProducts(response);
              }, 1000);
            }}
            freeSolo
            renderInput={(product) => (
              <TextField
                {...product}
                variant="outlined"
                label="Rechercher le produit"
              />
            )}
            getOptionLabel={(option) => {
              return typeof option === 'string'
                ? option
                : (option as { name: string }).name;
            }}
            onChange={(_event, value) => {
              if (typeof value === 'string') {
                setSearchInput(value);
                setProductId(undefined);
              } else if (value && 'name' in value) {
                setSearchInput(value.name);
                setProductId(value.id);
              } else {
                setSearchInput('');
                setProductId(undefined);
              }
            }}
          />
        </Box>
        <Box width="20%">
          <Select
            fullWidth
            defaultValue={(0).toString()}
            onChange={handleYearSelect}
          >
            <MenuItem value={2025}>2025</MenuItem>
            <MenuItem value={2024}>2024</MenuItem>
            <MenuItem value={0}>Toutes les années</MenuItem>
          </Select>
        </Box>
        <Box width="20%" height={55}>
          <Button
            variant="contained"
            sx={{ height: 55 }}
            fullWidth
            color="primary"
            onClick={handleApply}
          >
            Appliquer
          </Button>
        </Box>
      </Box>
      {appliedYear && appliedProductId ? (
        <YearOneProductStats data={data} />
      ) : appliedProductId ? (
        <AllTimeOneProductStats data={data} />
      ) : (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <TableViewIcon color="disabled" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Aucun résultat
            </Typography>
            <Typography color="text.secondary">
              Veuillez rechercher le produit et appuyez sur "Appliquer"
            </Typography>
          </Paper>
        </Container>
      )}
    </Box>
  );
};

export default SalesDashboard;
