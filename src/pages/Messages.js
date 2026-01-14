import React from 'react';
import { Typography, Box } from '@mui/material';

export default function Messages() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Messages
      </Typography>
      <Typography>
        This is the Messages page. You can add message lists or inbox UI here.
      </Typography>
    </Box>
  );
}
