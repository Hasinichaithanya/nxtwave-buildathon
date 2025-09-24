import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';

const ApiKeyTest: React.FC = () => {
  const [apiKeyStatus, setApiKeyStatus] = useState<{
    exists: boolean;
    value: string;
    isQuoted: boolean;
  } | null>(null);

  useEffect(() => {
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
    setApiKeyStatus({
      exists: !!apiKey,
      value: apiKey ? `${apiKey.substring(0, 5)}...` : 'undefined',
      isQuoted: apiKey ? (apiKey.startsWith('"') && apiKey.endsWith('"')) : false
    });
  }, []);

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6">API Key Status</Typography>
      {apiKeyStatus && (
        <Box>
          <Typography>API Key exists: {apiKeyStatus.exists ? 'Yes' : 'No'}</Typography>
          <Typography>API Key value (first 5 chars): {apiKeyStatus.value}</Typography>
          <Typography>API Key is quoted: {apiKeyStatus.isQuoted ? 'Yes' : 'No'}</Typography>
          <Typography variant="caption" color="text.secondary">
            Note: If the API key is quoted, you may need to remove the quotes in the .env file
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default ApiKeyTest;