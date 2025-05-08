import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  Inventory as InventoryIcon,
  AddCircleOutline as AddCircleOutlineIcon,
} from '@mui/icons-material';
import NotificationPop from '../Notification/NotificationPop';

const ProducerNavbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <Button
        color="inherit"
        onClick={() => navigate('/addBatch')}
        startIcon={<AddCircleOutlineIcon />}
        sx={{
          fontSize: '1rem',
          textTransform: 'none',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
        }}
        data-testid="add-batch"
      >
        Ajouter un lot
      </Button>
      <Button
        color="inherit"
        onClick={() => navigate('/productPage')}
        startIcon={<InventoryIcon />}
        sx={{
          fontSize: '1rem',
          textTransform: 'none',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        Mes lots
      </Button>

      <NotificationPop />

    </>
  );
};

export default ProducerNavbar;
