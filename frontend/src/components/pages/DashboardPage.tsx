import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Select,
  MenuItem,
  Button,
  Typography,
  Card,
  CardContent,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

const AnimatedNumber: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const stepTime = 10;
    const steps = duration / stepTime;
    const increment = value / steps;

    const interval = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setDisplayValue(Math.round(start));
    }, stepTime);

    return () => clearInterval(interval);
  }, [value]);

  return <>{displayValue.toLocaleString()} {suffix}</>;
};

const AdminSalesDashboard: React.FC = () => {
  return (
    <Box p={4}>
      {/* Filtres */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={3}>
          <Select fullWidth defaultValue={2025}>
            <MenuItem value={2025}>2025</MenuItem>
            <MenuItem value={2024}>2024</MenuItem>
            <MenuItem value={2023}>2023</MenuItem>
          </Select>
        </Grid>
        <Grid item xs={12} md={3}>
          <Select fullWidth defaultValue="all">
            <MenuItem value="all">Tous les mois</MenuItem>
            <MenuItem value="janvier">Janvier</MenuItem>
            <MenuItem value="fevrier">Février</MenuItem>
            <MenuItem value="mars">Mars</MenuItem>
          </Select>
        </Grid>
        <Grid item xs={12} md={3}>
          <Select fullWidth defaultValue="all">
            <MenuItem value="all">Tous les produits</MenuItem>
            <MenuItem value="produitA">Produit A</MenuItem>
            <MenuItem value="produitB">Produit B</MenuItem>
          </Select>
        </Grid>
        <Grid item xs={12} md={3}>
          <Button variant="contained" fullWidth color="primary">
            Appliquer
          </Button>
        </Grid>
      </Grid>

      {/* Statistiques clés */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body1">Total des ventes</Typography>
              <Typography variant="h6">
                <AnimatedNumber value={25000} suffix="€" />
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body1">Nombre de ventes</Typography>
              <Typography variant="h6">
                <AnimatedNumber value={320} />
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body1">Produit le plus vendu</Typography>
              <Typography variant="h6">Produit A</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body1">Moyenne / vente</Typography>
              <Typography variant="h6">
                <AnimatedNumber value={78} suffix="€" />
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Graphiques en ligne */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ventes par mois
              </Typography>
              <Box height={260} display="flex" alignItems="center" justifyContent="center" bgcolor="#f5f5f5" color="#999">
                [Graphique ici - Courbe mensuelle]
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ventes par année
              </Typography>
              <Box height={260} display="flex" alignItems="center" justifyContent="center" bgcolor="#f5f5f5" color="#999">
                [Graphique ici - Bar chart annuel]
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tableau détaillé */}
      <Paper>
        <Box p={2}>
          <Typography variant="h6" gutterBottom>
            Détails des ventes
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Mois</TableCell>
                <TableCell>Produit</TableCell>
                <TableCell>Quantité</TableCell>
                <TableCell>CA (€)</TableCell>
                <TableCell>Prix unitaire (€)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Janvier</TableCell>
                <TableCell>Produit A</TableCell>
                <TableCell>50</TableCell>
                <TableCell>4 500</TableCell>
                <TableCell>90</TableCell>
              </TableRow>
              {/* Autres lignes... */}
            </TableBody>
          </Table>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminSalesDashboard;
