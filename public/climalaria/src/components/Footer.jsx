import React from "react";
import { useTheme } from "./ThemeContext";
import { FaInfoCircle } from "react-icons/fa";

const Footer = () => {
  const { isDarkMode } = useTheme();
  
  return (
    <footer className={`py-3 px-4 text-center ${
      isDarkMode 
        ? "bg-gray-800 text-gray-400 border-gray-700" 
        : "bg-white text-gray-500 border-gray-200"
    } text-sm border-t flex items-center justify-center`}>
      <FaInfoCircle className="mr-2" size={14} />
      <span>CliMalaria can make mistakes. Check important info.</span>
    </footer>
  );
};

export default Footer;