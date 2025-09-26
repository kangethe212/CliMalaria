import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext";
import apiService from "../utils/apiService";
import { toast } from "react-toastify";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email("Please enter a valid email address")
});

const ForgotPasswordPage = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema)
  });
  
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await apiService.auth.forgotPassword(data.email);
      toast.success("Password reset link sent to your email");
      navigate("/reset-password-sent", { state: { email: data.email } });
    } catch (error) {
      console.error("Password reset failed:", error);
      
      // Don't reveal if email exists or not for security reasons
      toast.success("If this email is registered, a password reset link has been sent");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className={`max-w-md w-full space-y-8 ${isDarkMode ? "bg-gray-800" : "bg-white"} p-10 rounded-xl shadow-xl`}>
        <div>
          <h2 className={`text-center text-3xl font-extrabold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            Forgot Password
          </h2>
          <p className={`mt-2 text-center text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            Enter your email address, and we'll send you a link to reset your password
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email" className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
              Email Address
            </label>
            <div className={`mt-1 relative rounded-md shadow-sm`}>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaEnvelope className={isDarkMode ? "text-gray-400" : "text-gray-500"} />
              </div>
              <input
                id="email"
                type="email"
                {...register("email")}
                className={`py-3 block w-full pl-10 pr-3 ${
                  isDarkMode 
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                    : "border-gray-300 text-gray-900 placeholder-gray-400"
                } focus:ring-blue-500 focus:border-blue-500 rounded-md ${
                  errors.email ? "border-red-500" : ""
                }`}
                placeholder="Enter your email"
              />
            </div>
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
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
              Send Reset Link
            </button>
          </div>
          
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
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;