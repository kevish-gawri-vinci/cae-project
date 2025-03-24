import { Basket } from "../../types";
import { Container, Typography } from "@mui/material";
import OneProduit from "./OneProduit";

interface ProduitListProps {
    basket: Basket;
}
const BookProduit: React.FC<ProduitListProps> = ({ basket }) => {
    return (
        <Container sx={{ marginTop: 4 }}>
            <Typography variant="h4" gutterBottom>Résumé de votre réservation</Typography>

            {basket.basket.length === 0 ? (
                <Typography variant="body1">Votre panier est vide.</Typography>
            ) : (
                basket.basket.map((batch) => <OneProduit key={batch.id} batch={batch} />)
            )}
        </Container>
    );
}
export default BookProduit;