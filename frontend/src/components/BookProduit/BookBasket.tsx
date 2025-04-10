import { Basket } from '../../types/basketTypes';
import { Container, Typography } from '@mui/material';
import OneProduit from './OneProduit';

interface ProduitListProps {
  basket: Basket;
}
const BookProduit: React.FC<ProduitListProps> = ({ basket }) => {
  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Résumé de votre réservation
      </Typography>

      {basket.batches.length === 0 ? (
        <Typography variant="body1">Votre panier est vide.</Typography>
      ) : (
        basket.batches.map((basketBatch) => (
          <OneProduit key={basketBatch.batche.id} batche={basketBatch.batche} />
        ))
      )}
    </Container>
  );
};
export default BookProduit;
