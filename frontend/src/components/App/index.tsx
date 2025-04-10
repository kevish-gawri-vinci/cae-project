import Footer from '../Footer';
import NavBar from '../Navbar';
import Box from '@mui/material/Box';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { UserContextProvider } from '../../contexts/UserContext';
import { BasketContextProvider } from '../../contexts/BasketContext';

const App = () => {
  return (
    <UserContextProvider>
      <BasketContextProvider>
        <Box>
          <Container
            component="main"
            sx={{
              flex: '1',
              minHeight: '80vh',
            }}
            disableGutters
            maxWidth={false}
          >
            <NavBar />
            <Outlet /> {}
          </Container>
          <Footer />
        </Box>
      </BasketContextProvider>
    </UserContextProvider>
  );
};

export default App;
