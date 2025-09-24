import React from 'react';
import { Paper, Typography, Box, Divider, Chip } from '@mui/material';

interface SimplifiedOutputProps {
  originalText: string;
  simplifiedText: string;
  language: string;
}

const SimplifiedOutput: React.FC<SimplifiedOutputProps> = ({
  originalText,
  simplifiedText,
  language,
}) => {
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Simplified Document
      </Typography>
      <Chip 
        label={`Simplified to ${language}`} 
        color="primary" 
        size="small" 
        sx={{ mb: 2 }} 
      />
      
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Original Text
          </Typography>
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2, 
              bgcolor: 'grey.50', 
              maxHeight: '400px', 
              overflow: 'auto',
              whiteSpace: 'pre-wrap'
            }}
          >
            <Typography variant="body2">{originalText}</Typography>
          </Paper>
        </Box>
        
        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />
        <Divider sx={{ display: { xs: 'block', md: 'none' } }} />
        
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Simplified Text
          </Typography>
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2, 
              bgcolor: 'rgba(25, 118, 210, 0.04)', 
              maxHeight: '400px', 
              overflow: 'auto',
              whiteSpace: 'pre-wrap'
            }}
          >
            <Typography variant="body2">{simplifiedText}</Typography>
          </Paper>
        </Box>
      </Box>
    </Paper>
  );
};

export default SimplifiedOutput;