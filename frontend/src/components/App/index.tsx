import { useState } from 'react';
import Footer from '../Footer';
import Header from '../Header';
import NavBar from '../Navbar';
import Box from '@mui/material/Box';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { UserContextProvider } from '../../contexts/UserContext';

const App = () => {
  const [, setActionToBePerformed] = useState(false);

  const handleHeaderClick = () => {
    setActionToBePerformed(true);
  };

  return (
    <UserContextProvider>
      <Box>
        <Header
          title="Terroir & Cie"
          version={0 + 1}
          handleHeaderClick={handleHeaderClick}
        />
        <Container
          component="main"
          sx={{
            flex: '1',
          }}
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
