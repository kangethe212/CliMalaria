import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useAuthStore } from './AuthStore';
import firestoreChatService from '@/utils/firestoreChatService';
import rasaService from '@/utils/rasaService';
import dialogflowService from '@/utils/dialogFlowService';

const generateChatTitle = (message) => {
  if (!message) return "New Conversation";
  
  const title = message.content.substring(0, 30);
  return title.length < message.content.length ? `${title}...` : title;
};

export const useChatStore = create(
  persist(
    (set, get) => ({
      // Store conversation data
      messages: [],
      isThinking: false,
      isCreatingChat: false,
      chats: [],
      currentChatId: null,
      error: null,
      
      // Loading states
      loadingStates: {
        sendingMessage: false,
        loadingChat: false,
        creatingChat: false,
        deletingChat: null, // null or chatId being deleted
        renamingChat: null, // null or chatId being renamed
        // New loading states
        initializingChats: false,
        clearingHistory: false
      },
      
      // Set loading state helper
      setLoadingState: (key, value) => {
        const currentLoadingStates = get().loadingStates;
        set({ 
          loadingStates: { 
            ...currentLoadingStates, 
            [key]: value 
          } 
        });
      },
      
      // Add a new message to the current conversation
      addMessage: async (message) => {
        const { messages, currentChatId, chats } = get();
        const updatedMessages = [...messages, message];
        
        // Update state right away for immediate UI feedback
        set({ messages: updatedMessages });
        
        // Save message to Firestore
        if (currentChatId) {
          try {
            // Add message to Firestore
            await firestoreChatService.addMessage(currentChatId, message);
            
            const freshMessages = await firestoreChatService.getChatMessages(currentChatId);
            const formattedMessages = freshMessages.map(msg => ({
              ...msg, 
              timestamp: msg.timestamp?.toDate() || new Date()
            }))

            if(formattedMessages.length > 0){
              set({ messages: formattedMessages })
            }
            // Update chat title if this is the first user message
            if (message.role === 'user' && messages.length === 0) {
              const chatIndex = chats.findIndex(chat => chat.id === currentChatId);
              
              if (chatIndex !== -1) {
                const updatedTitle = generateChatTitle(message);
                
                // Update title in Firestore
                await firestoreChatService.updateChat(currentChatId, {
                  title: updatedTitle
                });
                
                // Update local state
                const updatedChats = [...chats];
                updatedChats[chatIndex] = {
                  ...updatedChats[chatIndex],
                  title: updatedTitle
                };
                
                set({ chats: updatedChats });
              }
            }
          } catch (error) {
            console.error('Error saving message to Firestore:', error);
            // Don't update state since we already did for immediate feedback
          }
        }
      },
      
      // Add this new function to the store
// Update chat title
updateChatTitle: async (chatId, newTitle) => {
  const { setLoadingState } = get();
  try {
    setLoadingState('renamingChat', chatId);
    
    // Update title in Firestore
    await firestoreChatService.updateChat(chatId, {
      title: newTitle
    });
    
    // Update local state
    const { chats } = get();
    const chatIndex = chats.findIndex(chat => chat.id === chatId);
    
    if (chatIndex !== -1) {
      const updatedChats = [...chats];
      updatedChats[chatIndex] = {
        ...updatedChats[chatIndex],
        title: newTitle
      };
      
      set({ chats: updatedChats });
    }
    
    setLoadingState('renamingChat', null);
    return true;
  } catch (error) {
    console.error('Error updating chat title:', error);
    set({ error: error.message });
    setLoadingState('renamingChat', null);
    throw error;
  }
},
      // Set the thinking state (when waiting for bot response)
      setThinking: (isThinking) => set({ isThinking }),
      
      // Set an error message if something goes wrong
      setError: (error) => set({ error }),
      
      // Send a message to the Rasa server
      sendMessage: async (content) => {
        const { 
          addMessage, 
          setThinking, 
          setError, 
          currentChatId, 
          chats, 
          startNewChat,
          setLoadingState
        } = get();
        
        try {
          setThinking(true);
          setLoadingState('sendingMessage', true);
          setError(null);
          
          const { isCreatingChat } = get();
          // If a new chat is being created, wait for it to finish
          if(isCreatingChat){
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay for chat creation
          }
          /* What inferences do you make? What do you observe? Don't rush to generate code. Help me identify the problem first.*/
          // Check if currentChatId exists and is in the chats array
          // If not, create a new chat first
          let activeChatId = currentChatId;
          const chatExists = activeChatId && chats.find(c => c.id === activeChatId);
          if(!chatExists){
            // console.log("No Active Chat found. Creating a New one");
            activeChatId = await startNewChat();

            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay for chat creation
            console.log("New Chat Created with ID: ", activeChatId);
          }      
          
          // Add user message to the conversation
          const userMessage = {
            id: Date.now().toString(),
            role: 'user',
            content,
            timestamp: new Date()
          };
          await addMessage(userMessage);
          
          // Get user ID for Rasa
          const user = useAuthStore.getState().user;
          const userId = user?.id || 'anonymous';
          
          // Send message to Rasa using dialogflowService
          const botResponses = await dialogflowService.sendMessage(content, userId);
          //console.log('Bot responses:', botResponses);
          setThinking(false);
          setLoadingState('sendingMessage', false);
          // console.log('Bot responses:', JSON.stringify(botResponses, null, 2));
          // console.log("Some Bot Response here: ", botResponses)
          // Add bot response to the conversation
          if (botResponses.length > 0) {
            // Combine all responses from the bot
            const fullResponse = botResponses
              .map(resp => resp.text || '')
              .filter(text => text.trim() !== '')
              .join('\n\n');
              //console.log("Full Response: ", fullResponse)
            if (fullResponse.trim() !== '') {
              const botMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: fullResponse,
                timestamp: new Date()
              };
              await addMessage(botMessage);
            }
          } else {
            const fallbackMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: "I'm sorry, I didn't understand that. Could you try rephrasing your question?",
              timestamp: new Date()
            };
            await addMessage(fallbackMessage);
          }
        } catch (error) {
          console.error('Error sending message:', error);
          setThinking(false);
          setLoadingState('sendingMessage', false);
          setError(error.message);
          
          const errorMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: "I'm sorry, there was a problem connecting to the server. Please try again later.",
            timestamp: new Date(),
            isError: true
          };
          await addMessage(errorMessage);
        } 
      },
      
      // Start a new chat conversation
      startNewChat: async () => {
        const { isCreatingChat, setLoadingState } = get();

        if(isCreatingChat){
          const { currentChatId } = get();
          return currentChatId;
        }

        try {
          set({ isCreatingChat: true });
          setLoadingState('creatingChat', true);

          const user = useAuthStore.getState().user;
          const userId = user?.id || 'anonymous';
          
          // Create new chat in Firestore
          const chatData = {
            title: "New Conversation",
            userId,
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          const chatId = await firestoreChatService.createChat(chatData);
          
          // Create chat object for local state
          const newChat = {
            id: chatId,
            title: "New Conversation",
            timestamp: new Date(),
            userId
          };
          
          // Update local state
          const { chats } = get();
          const updatedChats = [newChat, ...chats];
          
          set({
            messages: [],
            currentChatId: chatId,
            chats: updatedChats,
            error: null, 
            isCreatingChat: false
          });
          
          setLoadingState('creatingChat', false);
          return chatId;
        } catch (error) {
          console.error('Error creating new chat:', error);
          set({ error: error.message, isCreatingChat: false });
          setLoadingState('creatingChat', false);
          throw error;
        }
      },
      
      // Load an existing chat by ID
      loadChat: async (chatId) => {
        const { setLoadingState } = get();
        try {
          setLoadingState('loadingChat', true);
          
          // Get chat data from Firestore
          const chat = await firestoreChatService.getChat(chatId);
          
          // Get messages for this chat
          const messages = await firestoreChatService.getChatMessages(chatId);
          
          // Format messages for our state structure
          const formattedMessages = messages.map(msg => ({
            ...msg,
            timestamp: msg.timestamp?.toDate() || new Date()
          }));
          
          // Update state
          set({
            currentChatId: chatId,
            messages: formattedMessages,
            error: null
          });
          
          setLoadingState('loadingChat', false);
          return chat;
        } catch (error) {
          console.error('Error loading chat:', error);
          set({ error: error.message });
          setLoadingState('loadingChat', false);
          throw error;
        }
      },
      
      // Delete a chat by ID
      deleteChat: async (chatId) => {
        const { setLoadingState } = get();
        try {
          setLoadingState('deletingChat', chatId);
          
          // Delete chat from Firestore
          await firestoreChatService.deleteChat(chatId);
          
          // Update local state
          const { chats, currentChatId } = get();
          const updatedChats = chats.filter(chat => chat.id !== chatId);
          
          set({ chats: updatedChats });
          
          // If the deleted chat was the current one, start a new chat
          if (currentChatId === chatId) {
            await get().startNewChat();
          }
          
          setLoadingState('deletingChat', null);
        } catch (error) {
          console.error('Error deleting chat:', error);
          set({ error: error.message });
          setLoadingState('deletingChat', null);
          throw error;
        }
      },
      
      // Initialize user's chats from Firestore
      initializeUserChats: async () => {
        const { setLoadingState } = get();
        const user = useAuthStore.getState().user;
        
        if (user) {
          try {
            setLoadingState('initializingChats', true);
            
            // Get user's chats from Firestore
            const firestoreChats = await firestoreChatService.getUserChats(user.id);
            
            // Format chats for our state structure
            const formattedChats = firestoreChats.map(chat => ({
              ...chat,
              timestamp: chat.updatedAt?.toDate() || new Date()
            }));
            
            set({ chats: formattedChats });
            
            setLoadingState('initializingChats', false);
          } catch (error) {
            console.error('Error initializing user chats:', error);
            set({ error: error.message });
            setLoadingState('initializingChats', false);
          }
        }
      },
      
      // Clear chat history for the current user
      clearChatHistory: async () => {
        const { setLoadingState } = get();
        const user = useAuthStore.getState().user;
        
        if (user) {
          try {
            setLoadingState('clearingHistory', true);
            
            // Delete all user's chats from Firestore
            const { chats } = get();
            
            // Create delete promises for all chats
            const deletePromises = chats.map(chat => 
              firestoreChatService.deleteChat(chat.id)
            );
            
            // Execute all deletes in parallel
            await Promise.all(deletePromises);
            
            // Reset local state
            set({ 
              chats: [],
              messages: [],
              currentChatId: null,
              error: null
            });
            
            // Start a new chat
            await get().startNewChat();
            
            setLoadingState('clearingHistory', false);
          } catch (error) {
            console.error('Error clearing chat history:', error);
            set({ error: error.message });
            setLoadingState('clearingHistory', false);
          }
        }
      }
    }),
    {
      name: 'chat-store',
      // Only store the current chat ID in localStorage
      partialize: (state) => ({
        currentChatId: state.currentChatId
      })
    }
  )
);

// Initialize user's chats when auth state changes
export const initializeChatStoreForUser = async () => {
  const { initializeUserChats } = useChatStore.getState();
  await initializeUserChats();
};

// Add a listener for auth changes
useAuthStore.subscribe(
  (state) => state.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) {
      initializeChatStoreForUser();
    }
  }
);