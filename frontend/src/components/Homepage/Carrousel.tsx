import {
  Container,
  Snackbar,
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  Alert,
} from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { UserContextType } from '../../types/types';
import { UserContext } from '../../contexts/UserContext';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Batch } from '../../types/batchTypes';


interface ProductCardProps {
  batches: Batch[]; // Replace with the correct type if available
}
const Body: React.FC<ProductCardProps> = ({ batches }) => {
  const [connected, setConnected] = useState(false);
  const { authenticatedUser } = useContext<UserContextType>(UserContext);

  useEffect(() => {
    if (authenticatedUser != null) {
      setConnected(true);
    }
  }, [authenticatedUser]);

  const handleSnackbarClose = () => {
    setConnected(false);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <Container
      component="main"
      sx={{
        mt: 8,
        mb: 2,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
      maxWidth="sm"
    >
      <div style={{ width: 700 }}>
        <Slider {...settings}>
          {batches.map((batch, index) => (
            <Card
              key={index}
              sx={{
                bgcolor: 'primary.main',
                color: 'secondary',
              }}
            >
              <CardHeader title={batch.name} />
              <CardMedia
                component="img"
                height="250"
                image={batch.photoUrl}
                alt={batch.name}
              />
              <CardContent>
                <Typography variant="body2" sx={{ color: 'secondary.main' }}>
                  {batch.description}
                </Typography>
                <br />
                <Typography variant="body2" sx={{ color: 'secondary.main' }}>
                  Prix : {batch.unitPrice}
                </Typography>
              </CardContent>
              <CardActions disableSpacing>
              <Typography variant="body2" sx={{ color: 'secondary.main' }}>
                new
              </Typography>
              </CardActions>
            </Card>
          ))}
        </Slider>
      </div>
      <br></br>
      <br></br>
      <br />

      {/* <Snackbar
        open={connected}
        autoHideDuration={2500}
        message="Vous êtes connectés"
        onClose={handleSnackbarClose}
      >
        <Alert severity='error' sx={{ width: '100%' }}>
          message
        </Alert>
      </Snackbar> */}
    </Container>
  );
};

export default Body;
