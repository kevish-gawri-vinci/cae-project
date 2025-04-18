import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const VolunteerNavbar = () => {
  const navigate = useNavigate();
  return (
    <>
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

export default VolunteerNavbar;
