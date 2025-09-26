import { db } from './firebaseConfig';
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore';

const firestoreChatService = {
  /**
   * Create a new chat conversation
   * @param {Object} chatData - Initial chat data
   * @returns {Promise<string>} - The ID of the new chat
   */
  createChat: async (chatData) => {
    try {
      // Add server timestamp
      const chatWithTimestamp = {
        ...chatData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      const chatRef = await addDoc(collection(db, 'chats'), chatWithTimestamp);
      return chatRef.id;
    } catch (error) {
      console.error('Error creating chat:', error);
      throw error;
    }
  },

  /**
   * Update a chat's metadata (title, etc.)
   * @param {string} chatId - The ID of the chat to update
   * @param {Object} chatData - New chat data
   * @returns {Promise<void>}
   */
  updateChat: async (chatId, chatData) => {
    try {
      const chatRef = doc(db, 'chats', chatId);
      
      // Add server timestamp
      const dataWithTimestamp = {
        ...chatData,
        updatedAt: serverTimestamp()
      };
      
      await updateDoc(chatRef, dataWithTimestamp);
    } catch (error) {
      console.error('Error updating chat:', error);
      throw error;
    }
  },

  /**
   * Get a chat by ID
   * @param {string} chatId - The ID of the chat
   * @returns {Promise<Object>} - Chat data
   */
  getChat: async (chatId) => {
    try {
      const chatRef = doc(db, 'chats', chatId);
      const chatSnap = await getDoc(chatRef);
      
      if (chatSnap.exists()) {
        return { id: chatSnap.id, ...chatSnap.data() };
      } else {
        throw new Error('Chat not found');
      }
    } catch (error) {
      console.error('Error getting chat:', error);
      throw error;
    }
  },

  /**
   * Get all chats for a user
   * @param {string} userId - The ID of the user
   * @returns {Promise<Array>} - Array of chat objects
   */
  getUserChats: async (userId) => {
    try {
      const chatsQuery = query(
        collection(db, 'chats'),
        where('userId', '==', userId),
        orderBy('updatedAt', 'desc')
      );
      
      const querySnapshot = await getDocs(chatsQuery);
      // console.log("Query Snapshot: :", querySnapshot);
      
      const chats = [];
      querySnapshot.forEach((doc) => {
        chats.push({ id: doc.id, ...doc.data() });
      });
      
      return chats;
    } catch (error) {
      console.error('Error getting user chats:', error);
      throw error;
    }
  },

  /**
   * Delete a chat
   * @param {string} chatId - The ID of the chat to delete
   * @returns {Promise<void>}
   */
  deleteChat: async (chatId) => {
    try {
      // First delete all messages in this chat
      await firestoreChatService.deleteAllChatMessages(chatId);
      
      // Then delete the chat itself
      const chatRef = doc(db, 'chats', chatId);
      await deleteDoc(chatRef);
    } catch (error) {
      console.error('Error deleting chat:', error);
      throw error;
    }
  },

  /**
   * Add a message to a chat
   * @param {string} chatId - The ID of the chat
   * @param {Object} messageData - Message data to add
   * @returns {Promise<string>} - The ID of the new message
   */
  addMessage: async (chatId, messageData) => {
    try {
      // Add message to chat's messages subcollection
      const messagesRef = collection(db, 'chats', chatId, 'messages');
      
      // Add server timestamp
      const messageWithTimestamp = {
        ...messageData,
        timestamp: serverTimestamp()
      };
      
      const messageDoc = await addDoc(messagesRef, messageWithTimestamp);
      
      // Update chat's updatedAt timestamp
      await updateDoc(doc(db, 'chats', chatId), {
        updatedAt: serverTimestamp(),
        lastMessage: messageData.content.substring(0, 50)
      });
      
      return messageDoc.id;
    } catch (error) {
      console.error('Error adding message:', error);
      throw error;
    }
  },

  /**
   * Get all messages for a chat
   * @param {string} chatId - The ID of the chat
   * @returns {Promise<Array>} - Array of message objects
   */
  getChatMessages: async (chatId) => {
    try {
      const messagesQuery = query(
        collection(db, 'chats', chatId, 'messages'),
        orderBy('timestamp', 'asc')
      );
      
      const querySnapshot = await getDocs(messagesQuery);
      
      const messages = [];
      querySnapshot.forEach((doc) => {
        messages.push({ id: doc.id, ...doc.data() });
      });
      
      return messages;
    } catch (error) {
      console.error('Error getting chat messages:', error);
      throw error;
    }
  },

  /**
   * Delete all messages in a chat
   * @param {string} chatId - The ID of the chat
   * @returns {Promise<void>}
   */
  deleteAllChatMessages: async (chatId) => {
    try {
      const messagesQuery = query(collection(db, 'chats', chatId, 'messages'));
      const querySnapshot = await getDocs(messagesQuery);
      
      const deletePromises = [];
      querySnapshot.forEach((messageDoc) => {
        const messageRef = doc(db, 'chats', chatId, 'messages', messageDoc.id);
        deletePromises.push(deleteDoc(messageRef));
      });
      
      await Promise.all(deletePromises);
    } catch (error) {
      console.error('Error deleting chat messages:', error);
      throw error;
    }
  }
};

export default firestoreChatService;