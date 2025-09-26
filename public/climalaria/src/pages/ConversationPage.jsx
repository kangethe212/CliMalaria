import React, { useState, useEffect, useCallback, useRef } from "react";
import ChatWindow from "../components/ChatWindow";
import InputField from "../components/InputField";
import Loader from "../components/Loader";
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from "../components/ThemeContext";
import { useChatStore } from "../store/ChatStore";
import { useAuthStore } from "../store/AuthStore";

const ConversationPage = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [showSidebar, setShowSidebar] = useState(true);
  const setAppLoading = useAuthStore((state) => state.setAppLoading);
  const isMounted = useRef(true);
  
  const { 
    messages, 
    isThinking, 
    currentChatId,
    loadingStates,
    sendMessage, 
    loadChat
  } = useChatStore();
  
  // Memoize functions to prevent unnecessary re-renders
  const memoizedLoadChat = useCallback(loadChat, []);

  // Initialize chat based on URL
  useEffect(() => {
 // Cleanup function to prevent memory leaks
      setAppLoading(true);
      
      const loadCurrentChat = async () => {
        if (chatId) {
          try {
            await memoizedLoadChat(chatId);
          } catch (error) {
            console.error("Error loading chat:", error);
            // If chat couldn't be loaded, navigate back to home
            navigate('/', { replace: true });
          }
        } else {
          // No chatId provided, redirect to home
          navigate('/', { replace: true });
        }
      };
      
      try {
        loadCurrentChat();
      } catch (error) {
        console.log("Error loading chat:", error);
      } finally {
        setAppLoading(false);
      }
      
    // Cleanup function to prevent memory leaks
    
    return () => {
      isMounted.current = false;
    };
  }, [chatId, memoizedLoadChat, navigate, setAppLoading]);

  // Handler for sending messages
  const handleSendMessage = async (content) => {
    try {
      await sendMessage(content);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  // Toggle sidebar visibility
  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  // Determine if we're in a loading state
  const isLoading = loadingStates.loadingChat;

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="flex h-full">
      {/* Main conversation area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toggle sidebar button */}
        <div className="p-2">
          <button 
            onClick={toggleSidebar}
            className={`p-2 rounded ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}
          >
            {showSidebar ? '← Hide Sidebar' : '→ Show Sidebar'}
          </button>
        </div>
        
        {/* Chat window */}
        <div className="flex-grow overflow-auto">
          <ChatWindow 
            messages={messages} 
            isThinking={isThinking || loadingStates.sendingMessage} 
          />
        </div>
        
        {/* Input field */}
        <div className="mt-auto">
          <InputField 
            transition={false}
            onSendMessage={handleSendMessage}
            disabled={loadingStates.sendingMessage || isThinking}
          />
        </div>
      </div>
    </div>
  );
};

export default ConversationPage;