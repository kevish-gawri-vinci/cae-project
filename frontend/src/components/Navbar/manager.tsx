import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ManagerNavbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <Button
        color="inherit"
        onClick={() => navigate('/addBatch')}
        sx={{ fontSize: '1.1rem', marginLeft: 'auto' }}
      >
        Nouveau gestionnaire
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/addBatch')}
        sx={{ fontSize: '1.1rem', marginRight: 'auto', marginLeft: 2 }}
      >
        Nouveau producteur
      </Button>
    </>
  );
};

export default ManagerNavbar;
