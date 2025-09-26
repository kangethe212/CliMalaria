import React, { useState, useEffect } from "react";
import { FaUserCircle, FaLock, FaEnvelope, FaUser } from "react-icons/fa";
import { useTheme } from "./ThemeContext";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import apiService from "../utils/apiService";
import { useAuthStore } from "../store/AuthStore";
import { useAuth } from '../utils/authContext'
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";

// Define schema for form validation
const profileSchema = z.object({
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Please enter a valid email address"),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional()
}).refine(data => {
  // If any password field is filled, validate all password fields
  if (data.currentPassword || data.newPassword || data.confirmPassword) {
    return data.currentPassword && data.currentPassword.length > 0;
  }
  return true;
}, {
  message: "Current password is required when changing password",
  path: ["currentPassword"]
}).refine(data => {
  // If current password is provided, require new password
  if (data.currentPassword) {
    return data.newPassword && data.newPassword.length >= 8;
  }
  return true;
}, {
  message: "New password must be at least 8 characters",
  path: ["newPassword"]
}).refine(data => {
  // Confirm passwords match
  if (data.newPassword) {
    return data.newPassword === data.confirmPassword;
  }
  return true;
}, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

const Profile = ({ user }) => {
  const { isDarkMode } = useTheme();
  const { updateUserData } = useAuth()
  const [toastError, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const fetchProfile = useAuthStore(state => state.fetchProfile)
  const isLoading = useAuthStore(state => state.isLoading);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: user.name,
      email: user.email,
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  });
  
  const watchCurrentPassword = watch("currentPassword");

  // Apply HTML class for dark mode to ensure scrollbar styling works
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  
  const onSubmit = async (data) => {
    // Clear previous messages
    setError("");
    setSuccess("");
    
    try {
      // First, handle profile update (username, email)
      const profileData = {
        username: data.username,
        email: data.email
      };
      
      // Only attempt to update profile if data has changed
      if (profileData.username !== user.name || profileData.email !== user.email) {
        const profileResult = await apiService.profile.updateProfile(profileData);
        
        // Update user data in auth context
        if (profileResult.success) {
          updateUserData(profileResult.user);
        }
      }
      
      // Handle password change if attempted
      if (data.currentPassword && data.newPassword) {
        await apiService.profile.changePassword(data.currentPassword, data.newPassword);
      }
      
      // Determine success message
      let successMessage = data.currentPassword 
      ? "Profile and password updated successfully" 
      : "Profile updated successfully";
    
      await fetchProfile();
      toast.success(successMessage);
      reset({
        username: data.username,
        email: data.email,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } 
    catch (error) {
      console.error('Update error:', error);
    
      // Extract Firebase error code and provide a user-friendly message
      let errorMessage = "An error occurred while updating your profile";
      
      if (error.code === 'auth/requires-recent-login') {
        errorMessage = "For security reasons, please log out and log back in before changing your email or password.";
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already in use by another account.";
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = "Please provide a valid email address.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "Password is too weak. Please use a stronger password.";
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = "Current password is incorrect.";
      } else if (error.code === 'auth/invalid-credential') {
        errorMessage = "The current password is wrong. Please try again.";
      } else {
        errorMessage = error.message || "An unknown error occurred.";
      }
    
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className={`mt-4 min-h-screen ${
      isDarkMode 
        ? "bg-gradient-to-b from-dark-background-secondary to-dark-background-default text-white" 
        : "bg-gradient-to-b from-blue-50 to-white text-slate-800"
    }`}>
      <div className="container mx-auto py-8 px-4">
        <div className={`max-w-6xl mx-auto rounded-xl overflow-hidden shadow-lg ${
          isDarkMode 
            ? "bg-dark-background-secondary border border-slate-700" 
            : "bg-white border border-blue-100 shadow-blue"
        }`}>
          {/* Main form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Two-column layout for profile content */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left column - User details */}
              <div className="lg:col-span-1">
                <div className={`rounded-xl p-6 ${
                  isDarkMode 
                    ? "bg-dark-background-tertiary border border-slate-700" 
                    : "bg-blue-50 border border-blue-100"
                }`}>
                  <div className="flex flex-col items-center mb-6">
                    <div className={`w-24 h-24 rounded-full overflow-hidden border-4 shadow-lg ${
                      isDarkMode 
                        ? "border-slate-700 bg-slate-800" 
                        : "border-white bg-white"
                    } mb-4`}>
                      <FaUserCircle size={88} className={
                        isDarkMode ? "text-slate-600" : "text-blue-200"
                      } />
                    </div>
                    <h2 className="text-xl font-bold">{user.name}</h2>
                    <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                      {user.email}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className={`text-lg font-semibold mb-2 flex items-center ${
                        isDarkMode ? "text-blue-400" : "text-blue-700"
                      }`}>
                        <FaUser className="mr-2" />
                        Account Information
                      </h3>
                      <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} text-sm`}>
                        Update your account details and personal information.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className={`text-lg font-semibold mb-2 flex items-center ${
                        isDarkMode ? "text-blue-400" : "text-blue-700"
                      }`}>
                        <FaLock className="mr-2" />
                        Security
                      </h3>
                      <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} text-sm`}>
                        Manage your password to keep your account secure.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right column - Edit forms */}
              <div className="lg:col-span-2 space-y-6">
                {/* Display global success message */}
                {success && (
                  <div className="p-4 rounded-lg bg-green-100 text-green-800 border border-green-200 shadow-sm flex items-start mb-6">
                    <div className="mr-3 mt-0.5 text-green-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>{success}</div>
                  </div>
                )}
                
                {/* Account Information Section */}
                <div>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center ${
                    isDarkMode ? "text-blue-400" : "text-blue-700"
                  }`}>
                    <FaUser className="mr-2" />
                    Account Information
                  </h3>
                  
                  <div className={`rounded-xl p-6 ${
                    isDarkMode 
                      ? "bg-dark-background-tertiary border border-slate-700" 
                      : "bg-blue-50 border border-blue-100"
                  }`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label 
                          htmlFor="username" 
                          className={`block mb-2 text-sm font-medium ${
                            isDarkMode ? "text-slate-300" : "text-slate-700"
                          }`}
                        >
                          Username
                        </label>
                        <div className={`flex items-center rounded-lg border ${
                          isDarkMode 
                            ? "bg-dark-background-accent border-slate-600" 
                            : "bg-white border-blue-200"
                        } ${errors.username ? "border-red-500" : ""} overflow-hidden focus-within:ring-2 ${
                          isDarkMode ? "focus-within:ring-blue-500" : "focus-within:ring-blue-400"
                        }`}>
                          <span className={`px-3 py-3 border-r ${
                            isDarkMode ? "border-slate-600 text-slate-400" : "border-blue-200 text-blue-500"
                          }`}>
                            <FaUser />
                          </span>
                          <input 
                            id="username"
                            type="text"
                            {...register("username")}
                            className={`w-full px-4 py-3 ${
                              isDarkMode 
                                ? "bg-dark-background-accent text-white" 
                                : "bg-white text-slate-800"
                            } focus:outline-none`}
                          />
                        </div>
                        {errors.username && (
                          <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label 
                          htmlFor="email" 
                          className={`block mb-2 text-sm font-medium ${
                            isDarkMode ? "text-slate-300" : "text-slate-700"
                          }`}
                        >
                          Email Address
                        </label>
                        <div className={`flex items-center rounded-lg border ${
                          isDarkMode 
                            ? "bg-dark-background-accent border-slate-600" 
                            : "bg-white border-blue-200"
                        } ${errors.email ? "border-red-500" : ""} overflow-hidden focus-within:ring-2 ${
                          isDarkMode ? "focus-within:ring-blue-500" : "focus-within:ring-blue-400"
                        }`}>
                          <span className={`px-3 py-3 border-r ${
                            isDarkMode ? "border-slate-600 text-slate-400" : "border-blue-200 text-blue-500"
                          }`}>
                            <FaEnvelope />
                          </span>
                          <input 
                            id="email"
                            type="email"
                            {...register("email")}
                            className={`w-full px-4 py-3 ${
                              isDarkMode 
                                ? "bg-dark-background-accent text-white" 
                                : "bg-white text-slate-800"
                            } focus:outline-none`}
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Security Section */}
                <div>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center ${
                    isDarkMode ? "text-blue-400" : "text-blue-700"
                  }`}>
                    <FaLock className="mr-2" />
                    Security
                  </h3>
                  
                  <div className={`rounded-xl p-6 ${
                    isDarkMode 
                      ? "bg-dark-background-tertiary border border-slate-700" 
                      : "bg-blue-50 border border-blue-100"
                  }`}>
                    <div className="space-y-6">
                      <div>
                        <label 
                          htmlFor="currentPassword" 
                          className={`block mb-2 text-sm font-medium ${
                            isDarkMode ? "text-slate-300" : "text-slate-700"
                          }`}
                        >
                          Current Password
                        </label>
                        <div className={`flex items-center rounded-lg border ${
                          isDarkMode 
                            ? "bg-dark-background-accent border-slate-600" 
                            : "bg-white border-blue-200"
                        } ${errors.currentPassword ? "border-red-500" : ""} overflow-hidden focus-within:ring-2 ${
                          isDarkMode ? "focus-within:ring-blue-500" : "focus-within:ring-blue-400"
                        }`}>
                          <span className={`px-3 py-3 border-r ${
                            isDarkMode ? "border-slate-600 text-slate-400" : "border-blue-200 text-blue-500"
                          }`}>
                            <FaLock />
                          </span>
                          <div className="relative w-full">
                             <input 
                              id="currentPassword"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your current password"
                              {...register("currentPassword")}
                              className={`w-full px-4 py-3 ${
                                isDarkMode 
                                  ? "bg-dark-background-accent text-white placeholder-slate-500" 
                                  : "bg-white text-slate-800 placeholder-slate-400"
                              } focus:outline-none`}
                            />
                            <button
                              type="button"
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                                isDarkMode ? "text-slate-400 hover:text-slate-300" : "text-slate-500 hover:text-slate-700"
                              }`}
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                          </div>
                        </div>
                        {errors.currentPassword && (
                          <p className="mt-1 text-sm text-red-500">{errors.currentPassword.message}</p>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label 
                            htmlFor="newPassword" 
                            className={`block mb-2 text-sm font-medium ${
                              isDarkMode ? "text-slate-300" : "text-slate-700"
                            }`}
                          >
                            New Password
                          </label>
                          <div className={`flex items-center rounded-lg border ${
                            isDarkMode 
                              ? "bg-dark-background-accent border-slate-600" 
                              : "bg-white border-blue-200"
                          } ${errors.newPassword ? "border-red-500" : ""} overflow-hidden focus-within:ring-2 ${
                            isDarkMode ? "focus-within:ring-blue-500" : "focus-within:ring-blue-400"
                          }`}>
                            <span className={`px-3 py-3 border-r ${
                              isDarkMode ? "border-slate-600 text-slate-400" : "border-blue-200 text-blue-500"
                            }`}>
                              <FaLock />
                            </span>
                            <div className="relative w-full">
                              <input 
                                id="newPassword"
                                type={showNewPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                {...register("newPassword")}
                                className={`w-full px-4 py-3 ${
                                  isDarkMode 
                                    ? "bg-dark-background-accent text-white placeholder-slate-500" 
                                    : "bg-white text-slate-800 placeholder-slate-400"
                                } focus:outline-none`}
                              />
                              <button
                                type="button"
                                className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                                  isDarkMode ? "text-slate-400 hover:text-slate-300" : "text-slate-500 hover:text-slate-700"
                                }`}
                                onClick={() => setShowNewPassword(!showNewPassword)}
                              >
                                {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                            </div>
                          </div>
                          {errors.newPassword && (
                            <p className="mt-1 text-sm text-red-500">{errors.newPassword.message}</p>
                          )}
                        </div>
                        
                        <div>
                          <label 
                            htmlFor="confirmPassword" 
                            className={`block mb-2 text-sm font-medium ${
                              isDarkMode ? "text-slate-300" : "text-slate-700"
                            }`}
                          >
                            Confirm New Password
                          </label>
                          <div className={`flex items-center rounded-lg border ${
                            isDarkMode 
                              ? "bg-dark-background-accent border-slate-600" 
                              : "bg-white border-blue-200"
                          } ${errors.confirmPassword ? "border-red-500" : ""} overflow-hidden focus-within:ring-2 ${
                            isDarkMode ? "focus-within:ring-blue-500" : "focus-within:ring-blue-400"
                          }`}>
                            <span className={`px-3 py-3 border-r ${
                              isDarkMode ? "border-slate-600 text-slate-400" : "border-blue-200 text-blue-500"
                            }`}>
                              <FaLock />
                            </span>
                            <div className="relative w-full">
                              <input 
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm new password"
                                {...register("confirmPassword")}
                                className={`w-full px-4 py-3 ${
                                  isDarkMode 
                                    ? "bg-dark-background-accent text-white placeholder-slate-500" 
                                    : "bg-white text-slate-800 placeholder-slate-400"
                                } focus:outline-none`}
                              />
                              <button
                                type="button"
                                className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                                  isDarkMode ? "text-slate-400 hover:text-slate-300" : "text-slate-500 hover:text-slate-700"
                                }`}
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                            </div>
                          </div>
                          {errors.confirmPassword && (
                            <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Button row */}
            <div className={`px-8 py-6 flex justify-end space-x-4 border-t ${
              isDarkMode ? "border-slate-700" : "border-blue-100"
            }`}>
              <Link 
                to="/chat" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                  isDarkMode 
                    ? "bg-dark-background-accent hover:bg-slate-700 text-slate-300 border border-slate-700" 
                    : "bg-white hover:bg-gray-50 text-slate-700 border border-blue-200 shadow-sm"
                }`}
              >
                Cancel
              </Link>
              <button 
                type="submit"
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                  isDarkMode 
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white" 
                    : "bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white"
                } shadow-sm hover:shadow-md transform hover:scale-105`}
              >
                {isLoading ? 
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </span> 
                  : "Save Changes"
                } 
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;