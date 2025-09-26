import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/AuthStore";
import { useTheme } from "../components/ThemeContext";
import { useChatStore } from "../store/ChatStore";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import Footer from "../components/Footer";

const AppLayout = ({ children, showFooter = false }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDarkMode } = useTheme();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { startNewChat, initializeUserChats } = useChatStore();
  const sidebarRef = useRef(null);
  
  // Initialize chat store when the component mounts and user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      initializeUserChats();
    }
  }, [isAuthenticated, initializeUserChats]);
   
  const handleStartNewChat = () => {
    startNewChat();
    setIsSidebarOpen(false);
    navigate("/chat?new=true", { replace: true });
  };

  const handleViewProfile = () => {
    setIsSidebarOpen(false);
    navigate("/profile", { replace: true });
  }
  
  // Handle hover for sidebar
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Create a trigger area at the left edge of the screen (20px wide)
      if (e.clientX <= 20 && !isSidebarOpen) {
        setIsSidebarOpen(true);
      } else if (isSidebarOpen && e.clientX > 264) {
        // Close sidebar if mouse moves far enough away from sidebar
        // Only if we're not hovering over the sidebar itself
        if (!sidebarRef.current?.contains(document.elementFromPoint(e.clientX, e.clientY))) {
          setIsSidebarOpen(false);
        }
      }
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isSidebarOpen]);

  // Close sidebar on mobile when navigating
  useEffect(() => {
    const handleRouteChange = () => {
      if (window.innerWidth < 768 && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };
    
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [isSidebarOpen]);


  const Logout = async () => {
    await logout();
    toast.success("You've logged out successfully!");
  }
  return (
    <div className={`h-screen flex flex-col ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-800"}`}>
      <Header 
        user={user}
        profile={handleViewProfile}
        logout={Logout} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className="flex flex-1 relative overflow-hidden">
        {/* Sidebar trigger area */}
        <div 
          className="fixed top-16 left-0 w-5 h-full z-10"
        />
        
        {/* Main content with scrolling */}
        <div className="flex-1 flex flex-col w-full transition-all duration-300 ease-in-out overflow-auto">
          {children}
        </div>
        
        {/* Sidebar */}
        <div ref={sidebarRef}>
          <Sidebar 
            isOpen={isSidebarOpen} 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
            onStartNewChat={handleStartNewChat}
          />
        </div>
      </div>
      
      {/* {showFooter && <Footer />} */}
    </div>
  );
};

export default AppLayout;