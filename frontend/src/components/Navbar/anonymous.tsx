import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AnonymousNavBar = () => {
  const navigate = useNavigate();

  return (
    <>
      <Button
        size="large"
        color="inherit"
        onClick={() => navigate('/register')}
        sx={{ fontSize: '1.25rem', marginLeft: 'auto' }}
      >
        s'inscrire
      </Button>
      <Button
        size="large"
        color="inherit"
        onClick={() => navigate('/login')}
        sx={{ fontSize: '1.25rem' }}
      >
        Se connecter
      </Button>
      <Button
        size="large"
        color="inherit"
        onClick={() => navigate('/add-batch-type')}
        sx={{ fontSize: '1.25rem' }}
      >
        Ajouter un type de batch
      </Button>
    </>
  );
};

export default AnonymousNavBar;
