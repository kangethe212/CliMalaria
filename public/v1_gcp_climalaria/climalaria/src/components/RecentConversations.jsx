import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaEdit, FaTimes, FaHistory } from 'react-icons/fa';
import { useTheme } from "../components/ThemeContext";
import { useChatStore } from "../store/ChatStore";
import { toast } from "react-toastify";

const RecentConversations = ({ onSelectChat, currentChatId, deletingChatId: externalDeletingChatId }) => {
  const { isDarkMode } = useTheme();
  const [showRecentChats, setShowRecentChats] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, chatId: null });
  const [renameModal, setRenameModal] = useState({ show: false, chatId: null, title: "" });
  
  const { chats, loadingStates, updateChatTitle } = useChatStore();
  
  // Use either external deletingChatId (if provided) or the one from loadingStates
  const deletingChatId = externalDeletingChatId || loadingStates?.deletingChat;
  const renamingChatId = loadingStates?.renamingChat;
  const isInitializing = loadingStates?.initializingChats;

  // Format timestamp to show relative time
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "";
    
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    // Less than a day
    if (diff < 86400000) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    // Less than a week
    else if (diff < 604800000) {
      const days = Math.floor(diff / 86400000);
      return `${days}d ago`;
    }
    // Otherwise show date
    else {
      return date.toLocaleDateString();
    }
  };

  // Handle delete confirmation
  const handleDeleteChat = (chatId) => {
    setConfirmDelete({ show: true, chatId });
  };

  // Handle rename
  const handleRenameClick = (e, chat) => {
    e.stopPropagation(); // Prevent navigation
    setRenameModal({ 
      show: true, 
      chatId: chat.id, 
      title: chat.title 
    });
  };

  // Handle submit rename
  const handleRenameSubmit = async (e) => {
    e.preventDefault();
    const { chatId, title } = renameModal;
    
    if (!title.trim()) {
      toast.error("Title cannot be empty");
      return;
    }

    try {
      await updateChatTitle(chatId, title.trim());
      setRenameModal({ show: false, chatId: null, title: "" });
      toast.success("Conversation renamed successfully");
    } catch (error) {
      console.error("Error renaming chat:", error);
      toast.error("Failed to rename conversation");
    }
  };

  return (
    <>
      {/* Collapsible header for Recent Conversations */}
      <div 
        className={`flex items-center justify-between cursor-pointer py-3 ${
          isDarkMode 
            ? "hover:bg-dark-background-accent" 
            : "hover:bg-blue-50"
        } rounded-lg px-4 transition-colors mb-3`}
        onClick={() => setShowRecentChats(!showRecentChats)}
      >
        <div className="flex items-center">
          <FaHistory className={`mr-2 ${
            isDarkMode ? "text-blue-400" : "text-blue-600"
          }`} />
          <h2 className={`text-xl font-semibold ${
            isDarkMode ? "text-white" : "text-blue-800"
          }`}>
            {!showRecentChats && "View "}Recent Conversations
          </h2>
        </div>
        
        {showRecentChats ? 
          <FaChevronUp className={isDarkMode ? "text-slate-300" : "text-slate-500"} /> : 
          <FaChevronDown className={isDarkMode ? "text-slate-300" : "text-slate-500"} />
        }
      </div>
      
      {/* Collapsible content */}
      {showRecentChats && (
        <div className={`space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar ${
          isDarkMode 
            ? "scrollbar-dark" 
            : "scrollbar-light"
        }`}>
          {isInitializing ? (
            <div className="flex justify-center py-6">
              <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-transparent border-blue-500 mb-2"></div>
                <span className={isDarkMode ? "text-slate-300" : "text-slate-600"}>
                  Loading your conversations...
                </span>
              </div>
            </div>
          ) : chats.length > 0 ? (
            chats.map((chat) => (
              <div 
                key={chat.id}
                className={`p-4 rounded-xl flex justify-between items-center ${
                  currentChatId === chat.id
                    ? (isDarkMode 
                        ? "bg-blue-900/40 border border-blue-800" 
                        : "bg-blue-50 border border-blue-200")
                    : (isDarkMode 
                        ? "bg-dark-background-accent border border-slate-700 hover:border-blue-800 hover:bg-slate-700/50" 
                        : "bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-blue")
                } cursor-pointer transition-all duration-200`}
              >
                <div 
                  className="flex-grow"
                  onClick={() => onSelectChat(chat.id)}
                >
                  <h3 className={`font-medium text-lg ${
                    isDarkMode 
                      ? currentChatId === chat.id ? "text-blue-300" : "text-white" 
                      : currentChatId === chat.id ? "text-blue-700" : "text-slate-800"
                  }`}>
                    {renamingChatId === chat.id ? (
                      <span className="inline-flex items-center">
                        <span className="animate-pulse">Renaming...</span>
                      </span>
                    ) : (
                      chat.title
                    )}
                  </h3>
                  
                  <span className={`text-xs ${
                    isDarkMode ? "text-slate-400" : "text-slate-500"
                  }`}>
                    {formatTimestamp(chat.timestamp)}
                  </span>
                </div>
                
                <div className="flex items-center">
                  {/* Edit button */}
                  <button
                    className={`mr-1 p-2 rounded-full ${
                      isDarkMode 
                        ? "text-slate-400 hover:text-blue-400 hover:bg-slate-700" 
                        : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                    } transition-colors duration-200`}
                    onClick={(e) => handleRenameClick(e, chat)}
                    disabled={renamingChatId === chat.id || deletingChatId === chat.id}
                    aria-label="Rename conversation"
                  >
                    <FaEdit size={14} />
                  </button>
                  
                  {/* Delete button with loading state */}
                  <button
                    className={`p-2 rounded-full ${
                      isDarkMode 
                        ? "text-slate-400 hover:text-red-400 hover:bg-slate-700" 
                        : "text-slate-500 hover:text-red-500 hover:bg-red-50"
                    } transition-colors duration-200`}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent navigation
                      handleDeleteChat(chat.id);
                    }}
                    disabled={deletingChatId === chat.id || renamingChatId === chat.id}
                    aria-label="Delete conversation"
                  >
                    {deletingChatId === chat.id ? (
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className={`p-6 text-center rounded-lg border ${
              isDarkMode 
                ? "text-slate-300 border-slate-700 bg-dark-background-accent" 
                : "text-slate-500 border-slate-200 bg-blue-50/50"
            }`}>
              <div className="flex flex-col items-center">
                <FaHistory className={`text-4xl mb-3 ${
                  isDarkMode ? "text-slate-500" : "text-blue-200"
                }`} />
                <p className="mb-2">No conversations yet</p>
                <p className="text-sm">
                  Start chatting below to begin your first conversation
                </p>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Confirmation modal for deleting conversations */}
      {confirmDelete.show && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <div className={`p-6 rounded-xl max-w-sm w-full transform transition-all duration-300 shadow-xl ${
            isDarkMode 
              ? "bg-dark-background-secondary border border-slate-700" 
              : "bg-white border border-slate-200"
          }`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-medium ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
                Delete Conversation
              </h3>
              <button 
                onClick={() => setConfirmDelete({ show: false, chatId: null })}
                className={`rounded-full p-2 ${
                  isDarkMode 
                    ? "hover:bg-slate-700 text-slate-400 hover:text-white" 
                    : "hover:bg-slate-100 text-slate-500 hover:text-slate-700"
                } transition-colors`}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>
            <p className={isDarkMode ? "text-slate-300" : "text-slate-600"}>
              Are you sure you want to delete this conversation? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end space-x-4">
              <button
                className={`px-4 py-2 rounded-lg font-medium ${
                  isDarkMode 
                    ? "bg-slate-700 text-slate-300 hover:bg-slate-600" 
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                } transition-colors`}
                onClick={() => setConfirmDelete({ show: false, chatId: null })}
              >
                Cancel
              </button>
              <button
                className={`px-4 py-2 rounded-lg font-medium ${
                  isDarkMode
                    ? "bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white"
                    : "bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white"
                } transition-colors`}
                onClick={() => {
                  const chatId = confirmDelete.chatId;
                  setConfirmDelete({ show: false, chatId: null });
                  
                  useChatStore.getState()
                    .deleteChat(chatId)
                    .then(() => {
                      toast.success("Conversation deleted successfully");
                    })
                    .catch((error) => {
                      console.error("Error deleting chat:", error);
                      toast.error("Failed to delete conversation");
                    });
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Rename modal */}
      {renameModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <div className={`p-6 rounded-xl max-w-sm w-full transform transition-all duration-300 shadow-xl ${
            isDarkMode 
              ? "bg-dark-background-secondary border border-slate-700" 
              : "bg-white border border-slate-200"
          }`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-medium ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
                Rename Conversation
              </h3>
              <button 
                onClick={() => setRenameModal({ show: false, chatId: null, title: "" })}
                className={`rounded-full p-2 ${
                  isDarkMode 
                    ? "hover:bg-slate-700 text-slate-400 hover:text-white" 
                    : "hover:bg-slate-100 text-slate-500 hover:text-slate-700"
                } transition-colors`}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleRenameSubmit}>
              <div className="mb-4">
                <label 
                  htmlFor="chat-title" 
                  className={`block mb-2 text-sm font-medium ${
                    isDarkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Conversation Title
                </label>
                <input
                  type="text"
                  id="chat-title"
                  value={renameModal.title}
                  onChange={(e) => setRenameModal({
                    ...renameModal,
                    title: e.target.value
                  })}
                  className={`w-full p-3 rounded-lg border ${
                    isDarkMode 
                      ? "bg-dark-background-accent border-slate-600 text-white placeholder-slate-400" 
                      : "bg-white border-slate-300 text-slate-900 placeholder-slate-500"
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode
                      ? "focus:ring-blue-500 focus:border-blue-500"
                      : "focus:ring-blue-400 focus:border-blue-400"
                  } transition-colors`}
                  placeholder="Enter a new title"
                  autoFocus
                />
              </div>
              
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  className={`px-4 py-2 rounded-lg font-medium ${
                    isDarkMode 
                      ? "bg-slate-700 text-slate-300 hover:bg-slate-600" 
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  } transition-colors`}
                  onClick={() => setRenameModal({ show: false, chatId: null, title: "" })}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-lg font-medium ${
                    !renameModal.title.trim() 
                      ? (isDarkMode ? "bg-slate-700 text-slate-500" : "bg-slate-200 text-slate-400")
                      : (isDarkMode
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white"
                        : "bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white")
                  } transition-colors ${
                    !renameModal.title.trim() ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                  disabled={!renameModal.title.trim()}
                >
                  Rename
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default RecentConversations;