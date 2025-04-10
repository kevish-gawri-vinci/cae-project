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
import { useTheme } from '@mui/material/styles';

const DashBoardPage: React.FC = () => {
  const theme = useTheme();

  const productData = [
    {
      id: 1,
      name: 'Pomme',
      salebymonth: 100,
      receivedbymonth: 120,
      salebyyear: 1200,
      receivedbyyear: 1400,
    },
    {
      id: 2,
      name: 'Banane',
      salebymonth: 80,
      receivedbymonth: 90,
      salebyyear: 800,
      receivedbyyear: 900,
    },
    {
      id: 3,
      name: 'Orange',
      salebymonth: 50,
      receivedbymonth: 60,
      salebyyear: 500,
      receivedbyyear: 600,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Tableau de bord
      </Typography>

      <Typography variant="h6" gutterBottom align="center">
        Récapitulatif des produits
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          mt: 2,
          backgroundColor: theme.palette.primary.main,
        }}
      >
        <Table
          sx={{
            borderCollapse: 'collapse',
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                borderBottom: `1px solid ${theme.palette.text.secondary}`,
              }}
            >
              <TableCell
                sx={{
                  color: theme.palette.text.secondary,
                  borderColor: theme.palette.text.secondary,
                }}
              >
                Produit
              </TableCell>
              <TableCell
                sx={{
                  color: theme.palette.text.secondary,
                  borderColor: theme.palette.text.secondary,
                }}
              >
                Reçu par mois
              </TableCell>
              <TableCell
                sx={{
                  color: theme.palette.text.secondary,
                  borderColor: theme.palette.text.secondary,
                }}
              >
                Vente par mois
              </TableCell>
              <TableCell
                sx={{
                  color: theme.palette.text.secondary,
                  borderColor: theme.palette.text.secondary,
                }}
              >
                Reçu par année
              </TableCell>
              <TableCell
                sx={{
                  color: theme.palette.text.secondary,
                  borderColor: theme.palette.text.secondary,
                }}
              >
                Vente par année
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productData.map((product) => (
              <TableRow
                key={product.id}
                sx={{
                  borderBottom: `1px solid ${theme.palette.text.secondary}`,
                }}
              >
                <TableCell
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.text.secondary,
                  }}
                >
                  {product.name}
                </TableCell>
                <TableCell
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.text.secondary,
                  }}
                >
                  {product.receivedbymonth}
                </TableCell>
                <TableCell
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.text.secondary,
                  }}
                >
                  {product.salebymonth}
                </TableCell>
                <TableCell
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.text.secondary,
                  }}
                >
                  {product.receivedbyyear}
                </TableCell>
                <TableCell
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.text.secondary,
                  }}
                >
                  {product.salebyyear}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default DashBoardPage;
