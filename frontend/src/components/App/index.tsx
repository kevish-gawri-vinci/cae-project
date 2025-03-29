import Footer from '../Footer';
import NavBar from '../Navbar';
import Box from '@mui/material/Box';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { UserContextProvider } from '../../contexts/UserContext';

const App = () => {
  return (
    <UserContextProvider>      
      <Box>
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
    </UserContextProvider>
  );
};

export default App;
