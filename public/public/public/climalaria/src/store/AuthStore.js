import { create } from "zustand";
import apiService from '../utils/apiService';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  appIsLoading: false, 
  setAppLoading: (isLoading) => set({ appIsLoading: isLoading }),
  
  // Sign Up Function
  signUp: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const result = await apiService.auth.register(userData);
      set({ 
        isLoading: false,
        user: result.user,
        isAuthenticated: false
      });
      
      return result;
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.message || "Sign up failed" 
      });
      throw error;
    }
  },
  
  // Login Function
  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      // Firebase always uses email for login, not username
      const result = await apiService.auth.login(
        credentials.email, 
        credentials.password
      );
      
      set({ 
        isLoading: false,
        user: result.user,
        isAuthenticated: true
      });
      
      return result;
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.message || "Login failed" 
      });
      throw error;
    }
  },   
  // Fetch User Profile
  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      // Firebase always uses email for login, not username
      const result = await apiService.auth.getCurrentUser()      
      set({ 
        isLoading: false,
        user: result.user,
        isAuthenticated: true
      });
      return result;
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.message || "Failed to fetch user profile" 
      });
      throw error;
    }
  },   
  // Add these new methods to your useAuthStore

loginWithGoogle: async () => {
  set({ isLoading: true, error: null });
  try {
    const result = await apiService.auth.signInWithGoogle();
    set({ 
      isLoading: false,
      user: result.user,
      isAuthenticated: true
    });
    
    return result;
  } catch (error) {
    set({ 
      isLoading: false, 
      error: error.message || "Google login failed" 
    });
    throw error;
  }
},

loginWithMicrosoft: async () => {
  set({ isLoading: true, error: null });
  try {
    const result = await apiService.auth.signInWithMicrosoft();
    set({ 
      isLoading: false,
      user: result.user,
      isAuthenticated: true
    });
    
    return result;
  } catch (error) {
    set({ 
      isLoading: false, 
      error: error.message || "Microsoft login failed" 
    });
    throw error;
  }
},
  // Logout Function
logout: async () => {
    set({ isLoading: true });
    
    await apiService.auth.logout();    
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
  
  // Check authentication status on app load
checkAuthStatus: () => {
    const user = apiService.auth.getCurrentUser();
    const isAuthenticated = apiService.auth.isAuthenticated();
    
    set({ 
      user, 
      isAuthenticated, 
      isLoading: false 
    });
  }
}));