import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext";

const ResetPasswordSentPage = () => {
  const { isDarkMode } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "your email";
  
  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className={`max-w-md w-full space-y-8 ${isDarkMode ? "bg-gray-800" : "bg-white"} p-10 rounded-xl shadow-xl`}>
        <div className="flex flex-col items-center">
          <div className={`p-3 rounded-full ${isDarkMode ? "bg-blue-900" : "bg-blue-100"}`}>
            <FaEnvelope className={`h-8 w-8 ${isDarkMode ? "text-blue-300" : "text-blue-600"}`} />
          </div>
          <h2 className={`mt-6 text-center text-2xl font-extrabold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            Check your email
          </h2>
          <p className={`mt-2 text-center text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            We've sent a password reset link to <span className="font-medium">{email}</span>
          </p>
          <div className="mt-8 text-center">
            <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
              Click the link in the email to reset your password.
              <br />
              If you don't see the email, check your spam folder.
            </p>
          </div>
        </div>
        
        <div className="mt-8 space-y-4">
          <button
            onClick={() => navigate("/login")}
            className={`w-full flex items-center justify-center py-3 px-4 border rounded-md shadow-sm text-sm font-medium ${
              isDarkMode
                ? "border-gray-600 text-white bg-gray-700 hover:bg-gray-600"
                : "border-gray-300 text-gray-700 bg-white hover:bg-gray-50"
            }`}
          >
            <FaArrowLeft className="mr-2" />
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordSentPage;