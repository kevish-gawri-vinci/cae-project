import { Typography } from '@mui/material';
import BasketPopover from '../Basket/BasketPop';

const CustomerNavbar = ({ firstname }: { firstname: string }) => {
  return (
    <>
      <Typography sx={{ marginLeft: 'auto' }} variant="h5">
        Bonjour {firstname} !
      </Typography>
      <BasketPopover />
    </>
  );
};

export default CustomerNavbar;
