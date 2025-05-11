import {
  Box,
  Button,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  PersonAdd as PersonAddIcon,
  Agriculture as AgricultureIcon,
  Dashboard as DashboardIcon,
  PostAdd as PostAddIcon,
  Inventory as InventoryIcon,
  PointOfSale as PointOfSaleIcon,
} from '@mui/icons-material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PersonAddAltSharpIcon from '@mui/icons-material/PersonAddAltSharp';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import { useState } from 'react';

const ManagerNavbar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [box, setBox] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);
  const openBox = Boolean(box);

  const handleBoxClick = (event: React.MouseEvent<HTMLElement>) => {
    setBox(event.currentTarget);
  };
  const handleBoxClose = () => {
    setBox(null);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navAddItems = [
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
  ];
  const navBoxItems = [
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
      label: 'Nouveau type de produit',
      path: '/register/productType',
      icon: <PostAddIcon />,
      testId: 'new-product-type',
    },
  ];
  const navItems = [
    {
      label: 'Tableau de bord',
      path: '/dashboard',
      icon: <DashboardIcon />,
      testId: 'dashboard',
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
      <Button
        color="inherit"
        onClick={handleMenuClick}
        sx={{
          textTransform: 'none',
          fontSize: '0.875rem',
          px: 1.5,
          py: 1,
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
          },
        }}
        data-testid="add-button"
      >
        <PersonAddAltSharpIcon sx={{ color: 'green' }} fontSize="large" />
        <Typography variant="body1" sx={{ ml: 1 }}>
          Ajouter
        </Typography>
      </Button>
      <Menu
        open={open}
        anchorEl={anchorEl}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            minWidth: '200px',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        {navAddItems.map((item) => (
          <MenuItem
            key={item.path}
            onClick={() => {
              handleMenuClose();
              navigate(item.path);
            }}
            sx={{
              gap: 2,
              fontSize: '1.15rem',
            }}
            data-testid={item.testId}
          >
            {item.icon}
            <Typography variant="body1">{item.label}</Typography>
          </MenuItem>
        ))}
      </Menu>
      <Button
        color="inherit"
        onClick={handleBoxClick}
        sx={{
          textTransform: 'none',
          fontSize: '0.875rem',
          px: 1.5,
          py: 1,
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
          },
        }}
        data-testid="lots-button"
      >
        <AllInboxIcon sx={{ color: 'green' }} fontSize="large" />
        <Typography variant="body1" sx={{ ml: 1 }}>
          Lots
        </Typography>
      </Button>
      <Menu
        open={openBox}
        anchorEl={box}
        onClose={handleBoxClose}
        PaperProps={{
          sx: {
            minWidth: '200px',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        {navBoxItems.map((item) => (
          <MenuItem
            key={item.path}
            onClick={() => {
              handleBoxClose();
              navigate(item.path);
            }}
            sx={{
              gap: 2,
              fontSize: '1.15rem',
            }}
            data-testid={item.testId}
          >
            {item.icon}
            <Typography variant="body1">{item.label}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default ManagerNavbar;
