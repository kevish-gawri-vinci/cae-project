import React, { useEffect, useState } from 'react';
import { ProductSales } from '../../types/batchTypes';
import YearOneProductStats from './YearOneProductStats';
import { BarChart } from '@mui/x-charts';
import SalesTable from './SalesTable';

interface AllTimeOneProductStatsProps {
  data: ProductSales | undefined;
}

const AllTimeOneProductStats: React.FC<AllTimeOneProductStatsProps> = ({
  data,
}) => {
  const yearLabels = ['2023', '2024', '2025'];
  const [chartData, setChartData] = useState([
    { data: [0, 0, 0], color: '', label: 'Vendus' },
    { data: [0, 0, 0], color: '', label: 'Reçus' },
  ]);
  // Check if the monthlySales have many years or no
  const monthlySales = data?.monthlySales;
  const [hasOneYearResults, setHasOneYearResults] = useState(false);

  useEffect(() => {
    if (monthlySales == undefined) {
      return;
    }
    const checkIfOneYear = monthlySales?.find(
      (ms) => ms.year != monthlySales[0].year,
    );
    console.log('Check if One year ' + checkIfOneYear);
    if (!checkIfOneYear) {
      setHasOneYearResults(true);
      return;
    } else {
      setHasOneYearResults(false);
    }
    const tempData = [
      { data: [0, 0, 0], color: 'green', label: 'Vendus' },
      { data: [0, 0, 0], color: '#7F5C2A', label: 'Reçus' },
    ];
    monthlySales.forEach((ms) => {
      const yearIndex = ms.year - 2023;
      const soldData = tempData.at(0);
      const receivedData = tempData.at(1);
      if (soldData && receivedData) {
        soldData.data[yearIndex] += ms.soldQuantity;
        receivedData.data[yearIndex] += ms.receivedQuantity;
      }
    });
    setChartData(tempData);
  }, [monthlySales, data]);
  if (hasOneYearResults && monthlySales) {
    return <YearOneProductStats data={data} year={monthlySales[0]?.year} />;
  }
  return (
    <>
      <BarChart
        xAxis={[{ data: yearLabels }]}
        series={chartData}
        height={290}
      />
      <SalesTable data={data} year={1} />
    </>
  );
};

export default AllTimeOneProductStats;
