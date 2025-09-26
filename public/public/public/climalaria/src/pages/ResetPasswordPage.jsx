import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext";
import apiService from "../utils/apiService";
import { toast } from "react-toastify";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

const ResetPasswordPage = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [oobCode, setOobCode] = useState("");
  const [error, setError] = useState("");
  
  // Extract oobCode from URL parameters
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const code = queryParams.get('oobCode');
    
    if (!code) {
      setError("Invalid password reset link. Please request a new one.");
    } else {
      setOobCode(code);
    }
  }, [location]);
  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema)
  });
  
  const onSubmit = async (data) => {
    if (!oobCode) {
      setError("Invalid password reset link. Please request a new one.");
      return;
    }
    
    setIsLoading(true);
    try {
      await apiService.auth.confirmReset(oobCode, data.password);
      toast.success("Password reset successful! You can now log in with your new password.");
      navigate("/login");
    } catch (error) {
      console.error("Password reset failed:", error);
      
      if (error.code === 'auth/expired-action-code') {
        setError("This password reset link has expired. Please request a new one.");
      } else if (error.code === 'auth/invalid-action-code') {
        setError("Invalid password reset link. Please request a new one.");
      } else if (error.code === 'auth/weak-password') {
        setError("Please choose a stronger password.");
      } else {
        setError("Failed to reset password. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className={`max-w-md w-full space-y-8 ${isDarkMode ? "bg-gray-800" : "bg-white"} p-10 rounded-xl shadow-xl`}>
        <div>
          <h2 className={`text-center text-3xl font-extrabold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            Reset Password
          </h2>
          <p className={`mt-2 text-center text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            Create a new password for your account
          </p>
        </div>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        {!error && (
          <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="password" className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                New Password
              </label>
              <div className={`mt-1 relative rounded-md shadow-sm`}>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className={isDarkMode ? "text-gray-400" : "text-gray-500"} />
                </div>
                <input
                  id="password"
                  type="password"
                  {...register("password")}
                  className={`py-3 block w-full pl-10 pr-3 ${
                    isDarkMode 
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                      : "border-gray-300 text-gray-900 placeholder-gray-400"
                  } focus:ring-blue-500 focus:border-blue-500 rounded-md ${
                    errors.password ? "border-red-500" : ""
                  }`}
                  placeholder="Enter new password"
                />
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="confirmPassword" className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                Confirm New Password
              </label>
              <div className={`mt-1 relative rounded-md shadow-sm`}>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className={isDarkMode ? "text-gray-400" : "text-gray-500"} />
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword")}
                  className={`py-3 block w-full pl-10 pr-3 ${
                    isDarkMode 
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                      : "border-gray-300 text-gray-900 placeholder-gray-400"
                  } focus:ring-blue-500 focus:border-blue-500 rounded-md ${
                    errors.confirmPassword ? "border-red-500" : ""
                  }`}
                  placeholder="Confirm new password"
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-600">{errors.confirmPassword.message}</p>
              )}
            </div>
            
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                  isDarkMode
                    ? "bg-blue-600 hover:bg-blue-700 focus:ring-blue-800"
                    : "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
                } focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isLoading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                Reset Password
              </button>
            </div>
          </form>
        )}
        
        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className={`font-medium ${
              isDarkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500"
            }`}
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;