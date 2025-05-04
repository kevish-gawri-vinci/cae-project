import { Alert, AlertColor, Snackbar } from '@mui/material';
import { createContext, useState, ReactNode } from 'react';

interface AlertContextType {
  showSuccessMessage: (message: string) => void;
  showErrorMessage: (message: string) => void;
}

const defaultAlertContext: AlertContextType = {
  showSuccessMessage: () => {},
  showErrorMessage: () => {},
};

const AlertContext = createContext<AlertContextType>(defaultAlertContext);

const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState<AlertColor | undefined>(undefined);

  const showSuccessMessage = (msg: string) => {
    setOpen(false);
    setMessage(msg);
    setTimeout(() => setOpen(true), 100);
    setSeverity('success');
  };

  const showErrorMessage = (msg: string) => {
    setOpen(false);
    setMessage(msg);
    setTimeout(() => setOpen(true), 100);
    setSeverity('error');
  };

  const handleClose = () => setOpen(false);

  return (
    <AlertContext.Provider value={{ showSuccessMessage, showErrorMessage }}>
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
        <Alert
          severity={severity}
          onClose={handleClose}
          sx={{ width: '100%' }}
          data-testid="success-alert"
        >
          {message}
        </Alert>
      </Snackbar>
    </AlertContext.Provider>
  );
};

export { AlertProvider, AlertContext };
