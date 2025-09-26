import React, { useState, useMemo } from "react";
import { FaTimes, FaSun, FaMoon, FaHistory, FaCalendarAlt, FaCalendarWeek, FaPlusCircle, FaCog } from "react-icons/fa";
import { useTheme } from "./ThemeContext";
import { useNavigate } from "react-router-dom";
import { useChatStore } from "@/store/ChatStore";

const Sidebar = ({ isOpen, toggleSidebar, onStartNewChat }) => {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);
  
  // Get chats from the store
  const { chats, startNewChat } = useChatStore();
  
  // Group chats by time periods
  const groupedChats = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    // Sort chats by timestamp (newest first)
    const sortedChats = [...chats].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    
    return [
      {
        period: "Today",
        icon: <FaCalendarAlt />,
        chats: sortedChats.filter(chat => 
          chat.timestamp >= today
        )
      },
      {
        period: "Past 7 Days",
        icon: <FaCalendarWeek />,
        chats: sortedChats.filter(chat => 
          chat.timestamp >= weekAgo && chat.timestamp < today
        )
      },
      {
        period: "Past 30 Days",
        icon: <FaHistory />,
        chats: sortedChats.filter(chat => 
          chat.timestamp >= monthAgo && chat.timestamp < weekAgo
        )
      },
      {
        period: "Older",
        icon: <FaHistory />,
        chats: sortedChats.filter(chat => 
          chat.timestamp < monthAgo
        )
      }
    ];
  }, [chats]);
  
  // Use the onStartNewChat prop passed from AppLayout
  const handleStartNewChat = () => {
   // navigate("/")
    startNewChat();
    // Delegate to the parent component's handler
    if (onStartNewChat) {
      onStartNewChat();
    } else {
      navigate('/');
      if (isOpen && window.innerWidth < 768) {
        toggleSidebar();
      }
    }
  };
  
  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  // Format timestamp for display
  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const random = Math.random(1, 1000);
  
  return (
    <aside 
      className={`fixed top-0 left-0 h-full transition-all duration-300 ease-in-out w-64 z-30
                 ${isOpen ? "translate-x-0" : "-translate-x-full"} 
                 ${isDarkMode 
                   ? "bg-dark-background-secondary border-r border-slate-700 text-white" 
                   : "bg-white text-slate-800 border-r border-blue-100"} 
                 shadow-lg mt-12`}
    >
      <div className="flex flex-col h-full">
        <div className={`p-4 border-b ${isDarkMode ? "border-slate-700" : "border-blue-100"}`}>
          <div className="flex justify-between items-center">
            <h2 className={`text-lg font-semibold ${isDarkMode ? "text-blue-400" : "text-blue-700"}`}>
              <div className="flex items-center">
                <FaHistory className="mr-2" />
                History
              </div>
            </h2>
            <div className="flex space-x-2">
              <button 
                onClick={toggleSettings}
                className={`rounded-full p-2 ${
                  isDarkMode 
                    ? "hover:bg-slate-700 text-slate-300 hover:text-blue-400" 
                    : "hover:bg-blue-50 text-slate-500 hover:text-blue-600"
                } transition-colors duration-200`}
                aria-label="Settings"
              >
                <FaCog size={18} />
              </button>
              <button 
                onClick={toggleSidebar} 
                className={`rounded-full p-2 ${
                  isDarkMode 
                    ? "hover:bg-slate-700 text-slate-300 hover:text-white" 
                    : "hover:bg-blue-50 text-slate-500 hover:text-blue-700"
                } transition-colors duration-200`}
                aria-label="Close sidebar"
              >
                <FaTimes size={18} />
              </button>
            </div>
          </div>
          
          {/* Settings dropdown */}
          {showSettings && (
            <div className={`mt-3 p-3 rounded-xl ${
              isDarkMode ? "bg-dark-background-tertiary" : "bg-blue-50"
            } border ${isDarkMode ? "border-slate-700" : "border-blue-100"}`}>
              <div className={`mb-2 font-medium ${
                isDarkMode ? "text-white" : "text-blue-800"
              }`}>Appearance</div>
              <button 
                onClick={toggleTheme} 
                className={`flex items-center justify-between w-full p-3 rounded-lg transition-all duration-200 ${
                  isDarkMode 
                    ? "bg-dark-background-accent hover:bg-blue-900/30 text-slate-200" 
                    : "bg-white hover:bg-blue-50 text-slate-700 border border-blue-200 shadow-blue hover:shadow-blue-lg"
                }`}
              >
                <span className="flex items-center">
                  {isDarkMode 
                    ? <FaSun size={16} className="mr-2 text-yellow-400" /> 
                    : <FaMoon size={16} className="mr-2 text-blue-600" />
                  }
                  <span>{isDarkMode ? "Light mode" : "Dark mode"}</span>
                </span>
                <span className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  {isDarkMode ? "Off" : "On"}
                </span>
              </button>
            </div>
          )}
        </div>
        
        {/* New Chat button */}
        <button
          onClick={handleStartNewChat}
          className={`flex items-center justify-center mx-4 mt-4 mb-2 py-3 px-4 rounded-lg transform hover:scale-105 transition-all duration-200 ${
            isDarkMode 
              ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-md" 
              : "bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white shadow-blue"
          }`}
        >
          <FaPlusCircle className="mr-2" size={16} />
          <span>Start New Chat</span>
        </button>
        
        <div className={`flex-1 overflow-y-auto p-4 custom-scrollbar ${
          isDarkMode ? "scrollbar-dark" : "scrollbar-light"
        }`}>
          {groupedChats.map((section, index) => (
            <div key={index} className="mb-6">
              {/* Only show sections with chats */}
              {section.chats.length > 0 && (
                <>
                  <div className={`mb-3 ${
                    isDarkMode ? "text-blue-400" : "text-blue-700"
                  } font-medium flex items-center`}>
                    <span className="mr-2">{section.icon}</span>
                    <span>{section.period}</span>
                  </div>
                  
                  <div className="space-y-2">
                    {section.chats.map((chat) => (
                      <div 
                        key={chat.id + random} 
                        onClick={() => {
                          navigate(`/conversation/${chat.id}`);
                          if (window.innerWidth < 768) {
                            toggleSidebar();
                          }
                        }}
                        className={`py-3 px-4 rounded-xl ${
                          isDarkMode 
                            ? "hover:bg-dark-background-accent bg-dark-background-tertiary text-white border border-slate-700 hover:border-slate-600" 
                            : "hover:bg-blue-50 bg-white text-slate-800 border border-blue-100 hover:border-blue-200 shadow-sm hover:shadow-blue"
                        } cursor-pointer transition-all duration-200 transform hover:-translate-y-0.5`}
                      >
                        <div className="font-medium text-sm truncate">{chat.title}</div>
                        <div className={`text-xs mt-1 ${
                          isDarkMode ? "text-slate-400" : "text-slate-500"
                        }`}>
                          {formatTimestamp(chat.timestamp)}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
          
          {chats.length === 0 && (
            <div className={`${
              isDarkMode ? "bg-dark-background-tertiary border border-slate-700" : "bg-blue-50/50 border border-blue-100"
            } rounded-xl p-6 text-center my-6`}>
              <FaHistory className={`text-4xl mx-auto mb-3 ${
                isDarkMode ? "text-slate-600" : "text-blue-200"
              }`} />
              <p className={`${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              } font-medium`}>
                No conversation history yet
              </p>
              <p className={`text-sm mt-1 ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}>
                Start a new chat to begin
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;