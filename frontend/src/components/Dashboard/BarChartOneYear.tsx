import React, { useEffect, useState } from 'react';
import { ProductSales } from '../../types/batchTypes';
import { BarChart } from '@mui/x-charts';
import { Paper, Typography } from '@mui/material';

type BarChartOneYearProps = {
  data: ProductSales | undefined;
  year?: number;
};

const BarChartOneYear: React.FC<BarChartOneYearProps> = ({
  data,
  year = 0,
}) => {
  const monthsArray = year
    ? [
        'Jan ' + year.toString(),
        'Fév ' + year.toString(),
        'Mar ' + year.toString(),
        'Avr ' + year.toString(),
        'Mai ' + year.toString(),
        'Jun ' + year.toString(),
        'Jul ' + year.toString(),
        'Aoû ' + year.toString(),
        'Sep ' + year.toString(),
        'Oct ' + year.toString(),
        'Nov ' + year.toString(),
        'Déc ' + year.toString(),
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
  const [chartData, setChartData] = useState([
    {
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      color: 'green',
      label: 'Vendus',
    },
    {
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      color: '#7F5C2A',
      label: 'Reçus',
    },
  ]);
  const monthlySales = data?.monthlySales;
  // Increase sold quantity and received quantity
  useEffect(() => {
    if (monthlySales == undefined) {
      return;
    }
    const tempData = [
      {
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        color: 'green',
        label: 'Vendus',
      },
      {
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        color: '#7F5C2A',
        label: 'Reçus',
      },
    ];
    monthlySales.forEach((ms) => {
      const monthIndex = ms.month - 1;
      const soldData = tempData.at(0);
      const receivedData = tempData.at(1);
      if (soldData && receivedData) {
        soldData.data[monthIndex] += ms.soldQuantity;
        receivedData.data[monthIndex] += ms.receivedQuantity;
      }
    });
    setChartData(tempData);
  }, [monthlySales]);

  return (
    <Paper elevation={3} sx={{ marginBottom: 3, padding: 3 }}>
      <Typography variant="h5">Evolution des variations de stocks</Typography>
      <BarChart
        xAxis={[{ data: monthsArray }]}
        series={chartData}
        height={290}
      />
    </Paper>
  );
};

export default BarChartOneYear;
