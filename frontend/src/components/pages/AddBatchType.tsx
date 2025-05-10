import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Stack } from '@mui/material';

const AddBatchType: React.FC = () => {
  const [typeName, setTypeName] = useState('');
  const [types, setTypes] = useState<string[]>([]);

  const handleAddType = () => {
    if (typeName.trim() !== '') {
      setTypes([...types, typeName]);
      setTypeName('');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 4,
      }}
    >
      <Typography variant="h4" gutterBottom>
        Ajouter un Type
      </Typography>
      <Stack
        spacing={2}
        sx={{
          width: '100%',
          maxWidth: 400,
          backgroundColor: 'primary.main', 
          padding: 2, 
          borderRadius: 2,
        }}
      >
        <TextField
          label="Nom du type"
          variant="outlined"
          value={typeName}
          color='secondary'
          slotProps={{ inputLabel: { style: { color: 'secondary' } } }}
          onChange={(e) => setTypeName(e.target.value)}
          fullWidth
        />
        <Button
          variant="contained"
            color="secondary"
          onClick={handleAddType}
          disabled={typeName.trim() === ''}
        >
          Ajouter
        </Button>
      </Stack>
    </Box>
  );
};

export default AddBatchType;