import { Alert, Snackbar } from '@mui/material';
import { createContext, useState, ReactNode } from 'react';

interface AlertContextType {
  showSuccessMessage: (message: string) => void;
}

const defaultAlertContext: AlertContextType = {
  showSuccessMessage: () => {},
};

const AlertContext = createContext<AlertContextType>(defaultAlertContext);

const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const showSuccessMessage = (msg: string) => {
    setMessage(msg);
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  return (
    <AlertContext.Provider value={{ showSuccessMessage }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        slotProps={{
          clickAwayListener: {
            mouseEvent: false,
            touchEvent: false,
          },
        }}
      >
        <Alert severity="success" onClose={handleClose} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </AlertContext.Provider>
  );
};

export { AlertProvider, AlertContext };
