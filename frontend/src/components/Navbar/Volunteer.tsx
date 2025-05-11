import { Box, Button, Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  Inventory as InventoryIcon,
  PointOfSale as PointOfSaleIcon,
} from '@mui/icons-material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const VolunteerNavbar = () => {
  const navigate = useNavigate();
  const navItems = [
    {
      label: 'Réception de lot',
      path: '/receptionBatch',
      icon: <InventoryIcon />,
      testId: 'reception-batch',
    },
    {
      label: 'Vente libre',
      path: '/vente-libre',
      icon: <PointOfSaleIcon />,
      testId: 'vente-libre',
    },
    {
      label: 'Réservations',
      path: '/reservation/manager',
      icon: <CalendarMonthIcon />,
      testId: 'reservation-manager',
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        marginLeft: 'auto',
      }}
    >
      {navItems.map((item) => (
        <Tooltip key={item.path} title={item.label} arrow>
          <Button
            color="inherit"
            onClick={() => navigate(item.path)}
            startIcon={item.icon}
            sx={{
              textTransform: 'none',
              fontSize: '1rem',
              minWidth: 'auto',
              padding: '8px 12px',
              borderRadius: '4px',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
            data-testid={item.testId}
          >
            {item.label}
          </Button>
        </Tooltip>
      ))}
    </Box>
  );
};

export default VolunteerNavbar;
