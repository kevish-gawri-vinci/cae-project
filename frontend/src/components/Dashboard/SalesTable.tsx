import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import React from 'react';
import { ProductSales } from '../../types/batchTypes';

interface SalesTableProps {
  data: ProductSales | undefined;
  year?: number;
}

const SalesTable: React.FC<SalesTableProps> = ({ data, year }) => {
  const monthsArray = year
    ? [
        'Jan. ',
        'Fév. ',
        'Mar. ',
        'Avr. ',
        'Mai. ',
        'Jun. ',
        'Jul. ',
        'Aoû. ',
        'Sep. ',
        'Oct. ',
        'Nov. ',
        'Déc. ',
      ]
    : [
        'Janvier',
        'Février',
        'Mars',
        'Avril',
        'Mai',
        'Juin',
        'Juillet',
        'Août',
        'Septembre',
        'Octobre',
        'Novembre',
        'Décembre',
      ];
  const monthlySales = data?.monthlySales;
  monthlySales?.sort((a, b) => a.month - b.year);
  return (
    <Paper elevation={3} style={{ padding: 16 }}>
      <Typography variant="h5" gutterBottom>
        Tableau des ventes
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: '900', textAlign: 'center' }}>
                <Typography fontWeight="bold">
                  Mois {year ? '/ Année' : ''}
                </Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography fontWeight={'bold'}>Quantité reçue</Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography fontWeight={'bold'}>Quantité vendue</Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography fontWeight={'bold'}>Total nb ventes</Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography fontWeight={'bold'}>Prix u. moyen</Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography fontWeight={'bold'}>CA (€)</Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {monthlySales?.map((row) => (
              <TableRow key={`${row.month}-${row.year}`}>
                <TableCell sx={{ textAlign: 'center' }}>
                  {monthsArray[row.month - 1]} {year ? row.year : <></>}
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  {row.receivedQuantity}
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  {row.soldQuantity}
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  {row.totalNumberOfSales}
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  {row.avgUnitPrice.toFixed(2)} €
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  {row.totalSales.toFixed(2)} €
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default SalesTable;
