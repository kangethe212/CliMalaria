import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSignOutAlt, FaUserCircle, FaBars, FaUser } from "react-icons/fa";
import { useTheme } from "./ThemeContext";

const Header = ({ user, logout, profile, toggleSidebar }) => {
  const { isDarkMode } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-20 h-12 ${
      isDarkMode 
        ? "bg-gray-800 border-gray-700" 
        : "bg-white border-gray-200"
      } border-b shadow-sm flex items-center px-4 justify-between`}
    >
      <div className="flex items-center">
        {/* Mobile sidebar toggle */}
        <button
          onClick={toggleSidebar}
          className={`mr-4 p-2 rounded-full md:hidden ${
            isDarkMode 
              ? "text-gray-300 hover:bg-gray-700" 
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <FaBars size={18} />
        </button>
        
        <Link to="/" className="flex items-center">
          <span className={`font-bold text-xl ${
            isDarkMode ? "text-blue-400" : "text-blue-600"
          }`}>
            CliMalaria
          </span>
        </Link>
      </div>
      
      <div className="flex items-center relative" ref={dropdownRef}>
        {user && (
          <div className="flex items-center">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`flex items-center space-x-1 rounded-full p-1 ${
                isDarkMode 
                  ? "hover:bg-gray-700" 
                  : "hover:bg-gray-100"
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isDarkMode ? "bg-blue-600" : "bg-blue-500"
              } text-white`}>
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                ) : (
                  <FaUserCircle size={20} />
                )}
              </div>
              <span className={`text-sm font-medium hidden sm:block ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}>
                {user.name || user.email}
              </span>
            </button>
            
            {showDropdown && (
              <div className={`absolute right-0 top-12 w-48 rounded-lg shadow-lg overflow-hidden z-30 ${
                isDarkMode 
                  ? "bg-gray-800 border border-gray-700" 
                  : "bg-white border border-gray-200"
              }`}>
                <div className={`p-3 border-b ${
                  isDarkMode ? "border-gray-700" : "border-gray-200"
                }`}>
                  <p className={`text-sm font-medium ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}>
                    {user.name || "User"}
                  </p>
                  <p className={`text-xs truncate ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}>
                    {user.email}
                  </p>
                </div>
                <div className="p-2">
                  <button
                    onClick={profile}
                    className={`flex items-center w-full border rounded-md p-2 text-sm ${
                      isDarkMode 
                        ? "hover:bg-gray-700 text-gray-300" 
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <FaUser className="mr-2" />
                    View Profile
                  </button>
                </div>
                <div className="p-2">
                  <button
                    onClick={logout}
                    className={`flex items-center w-full border rounded-md p-2 text-sm ${
                      isDarkMode 
                        ? "hover:bg-gray-700 text-gray-300" 
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <FaSignOutAlt className="mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;