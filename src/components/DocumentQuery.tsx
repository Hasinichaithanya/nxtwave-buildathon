import React, { useState } from 'react';
import { Paper, Typography, TextField, Button, Box, List, ListItem, ListItemText, Divider } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface DocumentQueryProps {
  onQuerySubmit: (query: string) => Promise<string>;
  isDocumentLoaded: boolean;
}

const DocumentQuery: React.FC<DocumentQueryProps> = ({ onQuerySubmit, isDocumentLoaded }) => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [queryHistory, setQueryHistory] = useState<Array<{query: string, answer: string}>>([]);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = async () => {
    if (!query.trim() || !isDocumentLoaded) return;
    
    setIsLoading(true);
    try {
      const response = await onQuerySubmit(query);
      setAnswer(response);
      setQueryHistory([...queryHistory, { query, answer: response }]);
      setQuery('');
    } catch (error) {
      console.error('Error querying document:', error);
      setAnswer('Sorry, there was an error processing your query. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Ask Questions About Your Document
      </Typography>
      
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          label="Ask a question about your document"
          variant="outlined"
          value={query}
          onChange={handleQueryChange}
          disabled={!isDocumentLoaded || isLoading}
          placeholder={isDocumentLoaded ? "e.g., What are my rights under this policy?" : "Upload a document first"}
          sx={{ mb: 2 }}
        />
        <Button
          variant="contained"
          color="primary"
          endIcon={<SearchIcon />}
          onClick={handleSubmit}
          disabled={!query.trim() || !isDocumentLoaded || isLoading}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </Button>
      </Box>

      {answer && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Answer:
          </Typography>
          <Paper variant="outlined" sx={{ p: 2, bgcolor: 'rgba(25, 118, 210, 0.04)' }}>
            <Typography variant="body2">{answer}</Typography>
          </Paper>
        </Box>
      )}

      {queryHistory.length > 0 && (
        <Box>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Previous Questions
          </Typography>
          <List>
            {queryHistory.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <Divider component="li" />}
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={item.query}
                    secondary={
                      <React.Fragment>
                        <Typography
                          sx={{ display: 'inline' }}
                          component="span"
                          variant="body2"
                          color="text.primary"
                        >
                          Answer:
                        </Typography>
                        {` ${item.answer}`}
                      </React.Fragment>
                    }
                  />
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Box>
      )}
    </Paper>
  );
};

export default DocumentQuery;