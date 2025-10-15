'use client';
import { Box, Button, Typography } from '@mui/material';

export function MUIExample() {
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 2,
        bgcolor: 'background.paper',
        boxShadow: 2,
        textAlign: 'center',
      }}
    >
      <Typography variant="h6" gutterBottom>
        MUI + Emotion je aktivní ✅
      </Typography>
      <Button variant="contained">Testovací tlačítko</Button>
    </Box>
  );
}
