import axios from "axios";

// Check if a valid API key is provided
const isValidApiKey = () => {
  const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

  // Log detailed information about the API key
  console.log("Environment variable check:", {
    exists: !!apiKey,
    value: apiKey ? apiKey.substring(0, 5) + "..." : "undefined",
    isQuoted: apiKey && apiKey.startsWith('"') && apiKey.endsWith('"'),
    length: apiKey ? apiKey.length : 0,
    type: typeof apiKey,
  });

  // Return true if either the environment variable or hardcoded key is valid
  return apiKey;
};

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export const simplifyDocument = async (
  text: string,
  targetLanguage: string = "plain English"
): Promise<string> => {
  try {
    // Check if a valid API key is provided
    if (!isValidApiKey()) {
      throw new Error(
        "OpenAI API key is missing or invalid. Please set a valid API key in your environment variables (REACT_APP_OPENAI_API_KEY)."
      );
    }

    // Use environment variable or fallback to hardcoded key
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

    console.log(
      "Using API key for simplifyDocument:",
      apiKey ? apiKey.substring(0, 5) + "..." : "undefined"
    );

    const response = await axios.post<OpenAIResponse>(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4.1", // or 'gpt-3.5-turbo' for a more cost-effective option
        messages: [
          {
            role: "system",
            content: `You are an expert in simplifying complex legal and policy documents into ${targetLanguage}. 
            Maintain all the important information while making the text more accessible and easier to understand. 
            Use clear language, shorter sentences, and explain technical terms when necessary.`,
          },
          {
            role: "user",
            content: `Please simplify the following document into ${targetLanguage}, maintaining all important information but making it easier to understand:\n\n${text}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error: any) {
    console.error("Error simplifying document:", error);
    // Provide more specific error message if available
    const errorMessage =
      error.message || "Failed to simplify document. Please try again.";
    throw new Error(errorMessage);
  }
};

// Function to create embeddings for the document
export const createEmbeddings = async (text: string): Promise<number[]> => {
  try {
    // Check if a valid API key is provided
    if (!isValidApiKey()) {
      throw new Error(
        "OpenAI API key is missing or invalid. Please set a valid API key in your environment variables (REACT_APP_OPENAI_API_KEY)."
      );
    }

    // Use environment variable or fallback to hardcoded key
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
    console.log(
      "Using API key for createEmbeddings:",
      apiKey ? apiKey.substring(0, 5) + "..." : "undefined"
    );

    const response = await axios.post(
      "https://api.openai.com/v1/embeddings",
      {
        model: "text-embedding-ada-002",
        input: text,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    return response.data.data[0].embedding;
  } catch (error: any) {
    console.error("Error creating embeddings:", error);
    const errorMessage =
      error.message || "Failed to create embeddings for the document.";
    throw new Error(errorMessage);
  }
};

// Function to answer questions about the document using embeddings
export const queryDocument = async (
  query: string,
  documentText: string
): Promise<string> => {
  try {
    // Check if a valid API key is provided
    if (!isValidApiKey()) {
      throw new Error(
        "OpenAI API key is missing or invalid. Please set a valid API key in your environment variables (REACT_APP_OPENAI_API_KEY)."
      );
    }

    // In a real application, you would:
    // 1. Split the document into chunks
    // 2. Create embeddings for each chunk
    // 3. Store these embeddings (in memory or a vector database)
    // 4. Create an embedding for the query
    // 5. Find the most relevant chunks using cosine similarity
    // 6. Use these chunks as context for the answer

    // For this demo, we'll use a simplified approach
    // Use environment variable or fallback to hardcoded key
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
    console.log(
      "Using API key for queryDocument:",
      apiKey ? apiKey.substring(0, 5) + "..." : "undefined"
    );

    const response = await axios.post<OpenAIResponse>(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4", // or 'gpt-3.5-turbo'
        messages: [
          {
            role: "system",
            content:
              "You are an assistant that answers questions about legal documents and policies. Use only the provided document to answer questions. If the answer is not in the document, say so.",
          },
          {
            role: "user",
            content: `Document: ${documentText}\n\nQuestion: ${query}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error: any) {
    console.error("Error querying document:", error);
    const errorMessage =
      error.message || "Failed to answer question. Please try again.";
    throw new Error(errorMessage);
  }
};
