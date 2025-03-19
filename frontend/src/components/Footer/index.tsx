import { Box, Container, Typography, useTheme } from '@mui/material';

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      marginTop={2}
      sx={{
        py: 3,
        backgroundColor:
          theme.palette.mode === 'light'
            ? theme.palette.primary.light
            : theme.palette.primary.dark,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'inline-block',
            paddingRight: 2,
            color: theme.palette.primary.contrastText,
          }}
        >
          <Typography variant="body1">
            Contactez nous : contact@terroiretcie.be / +32 84 987 654
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
