/* eslint-disable prettier/prettier */
/* eslint-disable spaced-comment */
/* eslint-disable prettier/prettier */
/*import { useState } from 'react';*/
import Footer from '../Footer';
import Header from '../Header';
import NavBar from '../Navbar';
import Box from '@mui/material/Box';
import pizza from '../../assets/images/pizza.jpg';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';


const App = () => {
  /*const [, setActionToBePerformed] = useState(false);*/


  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundImage: `url(${pizza})`,
        backgroundSize: 'cover',
      }}
    >
      <Header/>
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
  );
};

export default App;
