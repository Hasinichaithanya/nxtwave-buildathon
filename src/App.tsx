import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Paper,
  Tab,
  Tabs,
  CssBaseline,
  ThemeProvider,
  createTheme,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Alert,
  Snackbar,
} from "@mui/material";
import DocumentUpload from "./components/DocumentUpload";
import SimplifiedOutput from "./components/SimplifiedOutput";
import DocumentQuery from "./components/DocumentQuery";
import EnvTest from "./components/EnvTest";
import ApiKeyTest from "./components/ApiKeyTest";
import { simplifyDocument, queryDocument } from "./services/openaiService";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
});

function App() {
  const [originalText, setOriginalText] = useState("");
  const [simplifiedText, setSimplifiedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [targetLanguage, setTargetLanguage] = useState("plain English");

  const [errorMessage, setErrorMessage] = useState("");

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      // Read the file content
      const text = await readFileAsText(file);
      setOriginalText(text);

      // Simplify the document using OpenAI
      const simplified = await simplifyDocument(text, targetLanguage);
      setSimplifiedText(simplified);

      // Switch to the simplified output tab
      setActiveTab(1);
    } catch (error: any) {
      console.error("Error processing file:", error);
      const message =
        error.message || "Error processing file. Please try again.";
      setErrorMessage(message);
      alert(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuerySubmit = async (query: string): Promise<string> => {
    if (!originalText) {
      return "Please upload a document first.";
    }

    try {
      return await queryDocument(query, originalText);
    } catch (error: any) {
      console.error("Error querying document:", error);
      const message =
        error.message || "Error processing your query. Please try again.";
      setErrorMessage(message);
      return message;
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleLanguageChange = (event: SelectChangeEvent) => {
    setTargetLanguage(event.target.value);
  };

  // Helper function to read file content
  const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target && typeof e.target.result === "string") {
          resolve(e.target.result);
        } else {
          reject(new Error("Failed to read file"));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsText(file);
    });
  };

  // Handle closing the error snackbar
  const handleCloseError = () => {
    setErrorMessage("");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Legal Document Simplifier
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Error message snackbar */}
        <Snackbar
          open={!!errorMessage}
          autoHideDuration={6000}
          onClose={handleCloseError}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseError}
            severity="error"
            sx={{ width: "100%" }}
          >
            {errorMessage}
          </Alert>
        </Snackbar>

        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Paper
            elevation={0}
            sx={{ p: 3, mb: 3, bgcolor: "background.default" }}
          >
            <Typography variant="h4" gutterBottom>
              Simplify Legal Documents
            </Typography>
            <Typography variant="body1" paragraph>
              Upload your legal document, policy, or terms & conditions, and
              we'll simplify it into plain language that's easy to understand.
            </Typography>
          </Paper>

          <Box sx={{ mb: 3 }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              aria-label="document tabs"
            >
              <Tab label="Upload" />
              <Tab label="Simplified Output" disabled={!simplifiedText} />
              <Tab label="Ask Questions" disabled={!originalText} />
            </Tabs>
          </Box>

          {/* API Key Test Component */}
          {/* <Box sx={{ mb: 3 }}>
            <ApiKeyTest />
          </Box> */}

          {activeTab === 0 && (
            <Box>
              <Box sx={{ mb: 3 }}>
                <FormControl fullWidth>
                  <InputLabel id="language-select-label">
                    Target Language
                  </InputLabel>
                  <Select
                    labelId="language-select-label"
                    id="language-select"
                    value={targetLanguage}
                    label="Target Language"
                    onChange={handleLanguageChange}
                  >
                    <MenuItem value="plain English">Plain English</MenuItem>
                    <MenuItem value="simple English for non-native speakers">
                      Simple English (ESL)
                    </MenuItem>
                    <MenuItem value="Hindi">Hindi</MenuItem>
                    <MenuItem value="Spanish">Spanish</MenuItem>
                    <MenuItem value="French">French</MenuItem>
                    <MenuItem value="German">German</MenuItem>
                    <MenuItem value="Chinese">Chinese</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <DocumentUpload
                onFileUpload={handleFileUpload}
                isLoading={isLoading}
              />
            </Box>
          )}

          {activeTab === 1 && simplifiedText && (
            <SimplifiedOutput
              originalText={originalText}
              simplifiedText={simplifiedText}
              language={targetLanguage}
            />
          )}

          {activeTab === 2 && (
            <DocumentQuery
              onQuerySubmit={handleQuerySubmit}
              isDocumentLoaded={!!originalText}
            />
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
