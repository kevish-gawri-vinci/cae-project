import Footer from '../Footer';
import NavBar from '../Navbar';
import Box from '@mui/material/Box';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { UserContextProvider } from '../../contexts/UserContext';
import { BasketContextProvider } from '../../contexts/BasketContext';
import { BatchContextProvider } from '../../contexts/BatchContext';

const App = () => {
  return (
    <UserContextProvider>
      <BatchContextProvider>
        <BasketContextProvider>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh', // ✅ important
            }}
          >
            <Container
              component="main"
              sx={{
                flex: '1',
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
      </BatchContextProvider>
    </UserContextProvider>
  );
};

export default App;
