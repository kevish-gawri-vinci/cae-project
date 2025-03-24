import {
  Box,
  Container,
  Typography,
  useTheme,
  IconButton,
} from '@mui/material';
import {
  Facebook,
  Instagram,
  Twitter,
  Email,
  Phone,
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        backgroundColor:
          theme.palette.mode === 'light'
            ? theme.palette.primary.light
            : theme.palette.primary.dark,
        color: theme.palette.primary.contrastText,
        textAlign: 'center',
        marginTop: 8,
      }}
    >
      <Container>
        {/* Nom du site */}
        <Typography variant="h6" gutterBottom>
          Terroir & Cie
        </Typography>

        {/* Contact avec icônes */}
        <Typography variant="body2">
          <Email fontSize="small" sx={{ verticalAlign: 'middle', mr: 1 }} />
          contact@terroiretcie.be &nbsp; | &nbsp;
          <Phone fontSize="small" sx={{ verticalAlign: 'middle', mr: 1 }} />
          +32 84 987 654
        </Typography>

        {/* Réseaux sociaux */}
        <Box sx={{ mt: 2 }}>
          <IconButton
            href="https://facebook.com"
            target="_blank"
            color="inherit"
          >
            <Facebook />
          </IconButton>
          <IconButton
            href="https://instagram.com"
            target="_blank"
            color="inherit"
          >
            <Instagram />
          </IconButton>
          <IconButton
            href="https://twitter.com"
            target="_blank"
            color="inherit"
          >
            <Twitter />
          </IconButton>
        </Box>

        {/* Mentions légales */}
        <Typography variant="caption" display="block" sx={{ mt: 2 }}>
          ©2025 Terroir & Cie - Tous droits réservés
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
