import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const EnvTest: React.FC = () => {
  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Environment Variable Test
      </Typography>
      <Box>
        <Typography variant="body1">
          REACT_APP_OPENAI_API_KEY is: {process.env.REACT_APP_OPENAI_API_KEY ? 'Set (value hidden for security)' : 'Not set'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Note: If this shows "Not set", make sure you've created a .env file with REACT_APP_OPENAI_API_KEY and restarted the application.
        </Typography>
      </Box>
    </Paper>
  );
};

export default EnvTest;