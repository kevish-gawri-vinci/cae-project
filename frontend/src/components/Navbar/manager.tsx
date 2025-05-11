import { Box, Button, Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  PersonAdd as PersonAddIcon,
  Agriculture as AgricultureIcon,
  Dashboard as DashboardIcon,
  PostAdd as PostAddIcon,
  Inventory as InventoryIcon,
  PointOfSale as PointOfSaleIcon,
} from '@mui/icons-material';

const ManagerNavbar = () => {
  const navigate = useNavigate();
  const navItems = [
    {
      label: 'Nouveau gestionnaire',
      path: '/register/manager',
      icon: <PersonAddIcon />,
      testId: 'new-manager',
    },
    {
      label: 'Nouveau producteur',
      path: '/register/producer',
      icon: <AgricultureIcon />,
      testId: 'new-producer',
    },
    {
      label: 'Tableau de bord',
      path: '/dashboard',
      icon: <DashboardIcon />,
      testId: 'dashboard',
    },
    {
      label: 'Demande de Lots',
      path: '/managerBatch',
      icon: <PostAddIcon />,
      testId: 'new-batch',
    },
    {
      label: 'Réception de lot',
      path: '/receptionBatch',
      icon: <InventoryIcon />,
      testId: 'reception-batch',
    },
    {
<<<<<<< HEAD
      label: 'Nouveau Type de lot',
      path: '/register/productType',
      icon: <AgricultureIcon />,
      testId: 'new-batch-type',
=======
      label: 'Vente libre',
      path: '/vente-libre',
      icon: <PointOfSaleIcon />,
      testId: 'vente-libre',
>>>>>>> origin/main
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

export default ManagerNavbar;
