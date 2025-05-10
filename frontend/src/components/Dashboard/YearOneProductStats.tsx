import { ProductSales } from '../../types/batchTypes';
import { Paper, Typography, Container } from '@mui/material';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import BarChartOneYear from './BarChartOneYear';
import SalesTable from './SalesTable';

interface YearOneProductStatsProps {
  data: ProductSales | undefined;
  year?: number;
}

const YearOneProductStats: React.FC<YearOneProductStatsProps> = ({
  data,
  year = 0,
}) => {
  if (data?.monthlySales.length == 0) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          <LeaderboardIcon color="disabled" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Aucun résultat
          </Typography>
          <Typography color="text.secondary">
            Aucune vente de ce produit pour l'année séléctionnée enregistrée.
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <>
      <BarChartOneYear data={data} year={year} />
      <SalesTable data={data} year={year} />
    </>
  );
};

export default YearOneProductStats;
