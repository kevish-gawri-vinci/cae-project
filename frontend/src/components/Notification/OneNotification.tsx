import { Box, Divider, Grid, Paper, Typography } from '@mui/material';
import { Notification } from '../../types/notificationTypes';
import { formatDate } from 'date-fns';

interface NotificationProps {
  notification: Notification;
}
const OneNotification: React.FC<NotificationProps> = ({ notification }) => {
  console.log('Notification:', notification);
  
  return (
    <Paper sx={{ p: 3, height: '100%' }} elevation={3}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box>
          <Typography variant="h6">{notification.reason}</Typography>
          <Typography variant="caption" color="text.secondary">
            {formatDate(new Date(notification.dateTime), 'dd/MM/yyyy')}
          </Typography>
        </Box>
      </Box>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h6" gutterBottom>
        Détails du Batch
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <img
            src={notification.inSaleBatchDto.photoUrl}
            alt={notification.inSaleBatchDto.name}
            style={{
              width: '100%',
              borderRadius: 4,
              maxHeight: 200,
              objectFit: 'cover',
            }}
          />
        </Grid>
        <Grid item xs={12} sm={8}>
          <Typography variant="subtitle1" gutterBottom>
            {notification.inSaleBatchDto.name}
          </Typography>
          <Typography variant="body2" paragraph>
            {notification.inSaleBatchDto.description}
          </Typography>

          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Type:</strong> {notification.inSaleBatchDto.type}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Unité:</strong> {notification.inSaleBatchDto.unit}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Prix unitaire:</strong>{' '}
                {notification.inSaleBatchDto.unitPrice.toFixed(2)} €
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Stock disponible:</strong>{' '}
                {notification.inSaleBatchDto.availableQuantity}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h6" gutterBottom>
        Message complet
      </Typography>
      <Typography variant="body1" paragraph sx={{ whiteSpace: 'pre-line' }}>
        {notification.message}
      </Typography>
    </Paper>
  );
};
export default OneNotification;