import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ProducerNavbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <Button
        color="inherit"
        onClick={() => navigate('/addBatch')}
        data-testid="add-batch"
        sx={{ marginLeft: 'auto', fontSize: '1.1rem' }}
      >
        Ajouter un lot
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/productPage')}
        sx={{ marginRight: 'auto', marginLeft: 2, fontSize: '1.1rem' }}
      >
        Mes lots
      </Button>
    </>
  );
};

export default ProducerNavbar;
