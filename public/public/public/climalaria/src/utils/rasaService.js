// rasaService.js - Handles communication with Rasa chatbot server

// Configuration for Rasa server
const RASA_API_URL = import.meta.env.VITE_RASA_API_URL || 'http://localhost:5005';

const rasaService = {
  /**
   * Send a message to the Rasa chatbot and get the response
   * @param {string} message - The user's message text
   * @param {string} userId - The unique identifier for the user (from Firebase)
   * @returns {Promise<Array>} - Array of bot responses
   */
  sendMessage: async (message, userId) => {
    try {
      const response = await fetch(`${RASA_API_URL}/webhooks/rest/webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: userId,
          message: message,
        }),
      });
  
      if (!response.ok) {
        throw new Error(`Error communicating with chatbot: ${response.statusText}`);
      }
  
      const data = await response.json();
     // console.log("Raw Rasa response data: ", JSON.stringify(data, null, 2));
      
      // Normalize response format to ensure text property is always at the top level
      const normalizedData = data.map(item => {
        // If the response has custom object with text, promote it to the top level
        if (item.custom && item.custom.text) {
          return {
            ...item,
            text: item.custom.text // Add text at top level
          };
        }
        return item; // Return the item unchanged if it's already in the right format
      });
      
      return normalizedData; // Return normalized array of bot responses
    } catch (error) {
      console.error('Rasa API error:', error);
      throw error;
    }
  },

  /**
   * Retrieve conversation history for a specific user
   * @param {string} userId - The unique identifier for the user (from Firebase)
   * @returns {Promise<Object>} - Conversation tracker object
   */
  getConversationHistory: async (userId) => {
    try {
      const response = await fetch(`${RASA_API_URL}/conversations/${userId}/tracker`);
      
      if (!response.ok) {
        throw new Error(`Error retrieving conversation: ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error retrieving conversation history:', error);
      throw error;
    }
  },
  
  /**
   * Parse a message using Rasa's NLU to get intent and entities
   * @param {string} message - The message to parse
   * @returns {Promise<Object>} - NLU parsing result
   */
  parseMessage: async (message) => {
    try {
      const response = await fetch(`${RASA_API_URL}/model/parse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: message }),
      });
      
      if (!response.ok) {
        throw new Error(`Error parsing message: ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error parsing message:', error);
      throw error;
    }
  }
};

export default rasaService;