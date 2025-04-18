import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ManagerNavbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <Button
        color="inherit"
        onClick={() => navigate('/register/manager')}
        sx={{ fontSize: '1.1rem', marginLeft: 'auto' }}
      >
        Nouveau gestionnaire
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/register/producer')}
        sx={{ fontSize: '1.1rem', marginRight: 'auto', marginLeft: 2 }}
      >
        Nouveau producteur
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/dashboard')}
        sx={{ fontSize: '1.1rem', marginRight: 'auto', marginLeft: 2 }}
      >
        Tableau de bord
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/managerBatch')}
        sx={{ fontSize: '1.1rem', marginRight: 'auto', marginLeft: 2 }}
      >
        Nouveau Lot
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/receptionBatch')}
        sx={{ fontSize: '1.1rem', marginRight: 'auto', marginLeft: 2 }}
      >
        Réception de lot
      </Button>
    </>
  );
};

export default ManagerNavbar;
