import { Box, Container, Typography, useTheme, Icon } from '@mui/material';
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
        position: 'sticky',
        display: 'grid',
        marginTop: '50px',
        width: '100%',
        padding: 2,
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
          <Icon sx={{ mr: 2 }}>
            <Facebook />
          </Icon>
          <Icon sx={{ mr: 2 }}>
            <Instagram />
          </Icon>
          <Icon>
            <Twitter />
          </Icon>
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
