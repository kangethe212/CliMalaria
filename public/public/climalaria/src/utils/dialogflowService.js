const WEBHOOK_URL = import.meta.env.VITE_DIALOGFLOW_WEBHOOK_URL || "https://us-central1-v2-climalaria-459407.cloudfunctions.net/dialogflow-webhook"
// const WEBHOOK_URL = import.meta.env.VITE_DIALOGFLOW_WEBHOOK_TEST_URL || "https://us-central1-v2-climalaria-459407.cloudfunctions.net/dialogflow-webhook-test"
const dialogflowService = {
  /**
   * Send a message to the DialogueFlow chatbot and get the response
   * @param {string} message - The user's message text
   * @param {string} userId - The unique identifier for the user (from Firebase)
   * @returns {Promise<Array>} - Array of bot responses (mimics Rasa format)
   */
  sendMessage: async (message, userId) => {
    try {
      const sessionId = userId; // Use userId as session ID
      
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          sessionId: sessionId,
          userId: userId
        }),
      });
     // console.log('Response from DialogueFlow:', response);
      // Check if the response is ok (status code 200)
      if (!response.ok) {
        throw new Error(`Error communicating with chatbot: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Format response to match Rasa's response format
      // Rasa returns an array: [{text: "response", ...}, ...]
      return [
        {
          text: data.fulfillmentText || data.response || "I didn't understand that.",
          custom: {
            // You can add custom data here if needed
            intent: data.intent,
            confidence: data.confidence
          }
        }
      ];
    } catch (error) {
      console.error('DialogueFlow API error:', error);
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
      // DialogueFlow doesn't have a direct conversation history endpoint
      // You could implement this through your webhook or Firestore
      console.log('Conversation history for DialogueFlow can be retrieved from Firestore');
      return {
        sender_id: userId,
        events: [], // Would come from Firestore chat history
        latest_message: {},
        active_loop: null,
        slots: {},
        latest_action_name: null
      };
    } catch (error) {
      console.error('Error retrieving conversation history:', error);
      throw error;
    }
  },
  
  /**
   * Parse a message to get intent and entities
   * @param {string} message - The message to parse
   * @returns {Promise<Object>} - NLU parsing result
   */
  parseMessage: async (message) => {
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          sessionId: 'parseOnly',
          parseOnly: true
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Error parsing message: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      return {
        intent: {
          name: data.intent || 'unknown',
          confidence: data.confidence || 0.0
        },
        entities: data.entities || [],
        text: message,
        intent_ranking: data.intentRanking || []
      };
    } catch (error) {
      console.error('Error parsing message:', error);
      throw error;
    }
  }
};

export default dialogflowService;