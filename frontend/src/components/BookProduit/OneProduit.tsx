import React, { useEffect, useState } from 'react';
import { BasketContextType, Batch } from '../../types';
import { Button, ButtonGroup, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { BasketContext } from '../../contexts/BasketContext';

interface OneProduitProps {
    batch: Batch;
}

const OneProduit: React.FC<OneProduitProps> = ({ batch }) => {
    const { updateQuandtityReserved} = useContext(BasketContext);
    const [quantity, setQuantity] = useState(1);

    const increaseQuantity = () => setQuantity(q => q + 1);
    const decreaseQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

    useEffect(() => {
        updateQuandtityReserved(batch.id, quantity);
    }, [quantity]);

    return (
        <Card sx={{ display: "flex", alignItems: "center", padding: 2, borderRadius: 2, maxWidth: 400 }}>
            <CardMedia
                component="img"
                image={batch.photo.url}
                alt={batch.produit.name}
                sx={{ width: 100, height: 100, marginRight: 2, borderRadius: 1 }}
            />
            <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6">{batch.produit.name}</Typography>
                <Typography variant="body2">{batch.produit.description}</Typography>
                <Typography variant="body1">Prix: {batch.price}€</Typography>
            </CardContent>
            <ButtonGroup variant="outlined" size="small">
                <Button onClick={decreaseQuantity}>-</Button>
                <Typography variant="body1" sx={{ padding: "0 8px", minWidth: 24, textAlign: "center" }}>
                    {quantity}
                </Typography>
                <Button onClick={increaseQuantity}>+</Button>
            </ButtonGroup>
        </Card>
    );
};

export default OneProduit;
function useContext(_BasketContext: React.Context<BasketContextType>): { updateQuandtityReserved: any; } {
    throw new Error('Function not implemented.');
}

