import React from "react";
import InputField from "../components/InputField";
import { useNavigate } from 'react-router-dom';
import { useTheme } from "../components/ThemeContext";
import { useChatStore } from "../store/ChatStore";
import RecentConversations from "../components/RecentConversations";
import { FaChartLine, FaMap, FaInfoCircle, FaShieldAlt } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  const { 
    sendMessage, 
    startNewChat,
    currentChatId,
    loadingStates
  } = useChatStore();

  // Handler for sending messages
  const handleSendMessage = async (content) => {
    try {
      // First start a new chat if needed
      if (!currentChatId) {
        await startNewChat();
      }
      
      // Then send the message
      await sendMessage(content);
      
      // Navigate to the conversation page after sending
      if (currentChatId) {
        navigate(`/conversation/${currentChatId}`);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  // Check if we're in a loading state
  const isCreatingChat = loadingStates?.creatingChat;
  const isSendingMessage = loadingStates?.sendingMessage;

  // Quick access feature cards
  const featureCards = [
    {
      id: 1,
      title: "Malaria Predictions",
      description: "Get AI-powered predictions for malaria cases in your region",
      icon: <FaChartLine size={24} />,
      action: () => handleSendMessage("Predict malaria cases for next month")
    },
    {
      id: 2,
      title: "Regional Analysis",
      description: "Understand malaria patterns across different counties",
      icon: <FaMap size={24} />,
      action: () => handleSendMessage("Compare malaria rates across Kenyan counties")
    },
    {
      id: 3,
      title: "Prevention Info",
      description: "Learn about effective malaria prevention strategies",
      icon: <FaInfoCircle size={24} />,
      action: () => handleSendMessage("What are the best malaria prevention methods?")
    },
    {
      id: 4,
      title: "Community Protection",
      description: "Discover community-based approaches to malaria control",
      icon: <FaShieldAlt size={24} />,
      action: () => handleSendMessage("How can communities combat malaria effectively?")
    }
  ];

  return (
    <div className={`flex-1 flex flex-col overflow-auto mt-4 ${
      isDarkMode 
        ? "bg-dark-background-secondary" 
        : "bg-gradient-to-b from-blue-50 to-white"
    }`}>
      {/* Decorative wave pattern */}
      <div className="absolute inset-x-0 top-0 h-64 pointer-events-none overflow-hidden">
        <div className={`absolute inset-0 bg-wave-pattern bg-no-repeat bg-bottom bg-contain opacity-${isDarkMode ? '10' : '40'}`}></div>
      </div>
      
      <div className="flex-grow p-6 overflow-auto relative z-10">
        <div className="max-w-4xl mx-auto w-full">
          {/* Header with gradient text */}
          <div className="text-center mb-10 mt-6">
            <h1 className={`text-4xl font-bold mb-3 ${
              isDarkMode 
                ? "text-gradient-to-r from-blue-400 to-blue-300" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500"
            }`}>
              Welcome to CliMalaria
            </h1>
            <p className={`text-lg ${
              isDarkMode ? "text-dark-text-secondary" : "text-blue-700"
            }`}>
              AI-powered insights for malaria prediction and prevention
            </p>
          </div>
          
          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {featureCards.map(card => (
              <div 
                key={card.id}
                onClick={card.action}
                className={`p-5 rounded-xl cursor-pointer transition-all duration-300 
                  ${isDarkMode 
                    ? "bg-dark-background-tertiary hover:bg-dark-background-accent border border-slate-700" 
                    : "bg-white hover:bg-blue-50 border border-blue-100 shadow-blue hover:shadow-blue-lg"
                  } transform hover:-translate-y-1`}
              >
                <div className="flex items-start">
                  <div className={`p-3 rounded-lg mr-4 ${
                    isDarkMode 
                      ? "bg-blue-900/30 text-blue-400" 
                      : "bg-blue-100 text-blue-600"
                  }`}>
                    {card.icon}
                  </div>
                  <div>
                    <h3 className={`font-semibold text-lg mb-1 ${
                      isDarkMode ? "text-white" : "text-blue-800"
                    }`}>
                      {card.title}
                    </h3>
                    <p className={`text-sm ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}>
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Recent conversations */}
          <div className={`mb-8 mt-6 p-5 rounded-xl ${
            isDarkMode 
              ? "bg-dark-background-tertiary border border-slate-700" 
              : "bg-white shadow-blue border border-blue-100"
          }`}>
            <RecentConversations 
              onSelectChat={(chatId) => navigate(`/conversation/${chatId}`)}
            />
          </div>
        </div>
      </div>
      
      {/* Input field area with enhanced styling */}
      <div className="mt-auto">
        {isCreatingChat || isSendingMessage ? (
          <div className={`flex items-center justify-center py-6 ${
            isDarkMode ? "bg-dark-background-tertiary" : "bg-white border-t border-blue-100"
          }`}>
            <div className="flex items-center space-x-3 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-500 border-t-transparent"></div>
              <span className={isDarkMode ? "text-blue-300" : "text-blue-600"}>
                {isCreatingChat ? "Creating new chat..." : "Sending message..."}
              </span>
            </div>
          </div>
        ) : (
          <InputField 
            onSendMessage={handleSendMessage} 
            disabled={isCreatingChat || isSendingMessage}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;