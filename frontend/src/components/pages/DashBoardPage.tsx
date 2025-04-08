import React from 'react';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

const DashBoardPage: React.FC = () => {
  // Exemple de données fictives pour les produits
  const productData = [
    { id:1, name: 'Pomme',  },
    { id: 2, name: 'Poires', quantity: 80, price: '2,00€' },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Tableau de bord
      </Typography>

      <Typography variant="h6" gutterBottom align="center">
        Récapitulatif des produits
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Produit</TableCell>
              <TableCell>Reçu par mois</TableCell>
              <TableCell>Vente par mois</TableCell>
              <TableCell>Reçu par année</TableCell>
              <TableCell>Vente par année</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productData.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.}</TableCell>
                <TableCell>{product.}</TableCell>
                <TableCell>{product.}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default DashBoardPage;
