/* eslint-disable prettier/prettier */
import { Box, Container, Typography, useTheme } from '@mui/material';


const Header = () => {
  const theme = useTheme();

  return (
    <Box
      component="header"
      sx={{
        px: 2,
        backgroundColor:
          theme.palette.mode === 'light'
            ? theme.palette.primary.light
            : theme.palette.primary.dark,
        color: (theme) => theme.palette.primary.contrastText,
      }}

    >
      <Container maxWidth="sm">
        <Typography variant="h1" sx={{ fontSize : '6rem' }}>
          Terroir & Cie
        </Typography>
      </Container>
    </Box>
  );
};

export default Header;
