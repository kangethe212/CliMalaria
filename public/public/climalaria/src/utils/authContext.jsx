import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import apiService from './apiService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Listen for Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Use existing user data from localStorage if available
        const storedUser = apiService.auth.getCurrentUser();
        
        if (storedUser) {
          setUser(storedUser);
        } else {
          // Create a user object based on Firebase user
          const userData = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email,
            role: 'user' // Default role
          };
          
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        }
      } else {
        setUser(null);
        localStorage.removeItem('user');
      }
      
      setLoading(false);
    });
    
    // Clean up subscription
    return () => unsubscribe();
  }, []);
  
  const login = async (username, password) => {
    const result = await apiService.auth.login(username, password);
    return result;
  };
  
  const register = async (userData) => {
    const result = await apiService.auth.register(userData);
    return result;
  };
  
  const logout = async () => {
    await apiService.auth.logout();
  };
  
  const updateUserData = (newUserData) => {
    setUser(prevUser => ({ ...prevUser, ...newUserData }));
    localStorage.setItem('user', JSON.stringify({ ...user, ...newUserData }));
  };
  
  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        loading, 
        isAuthenticated: !!user || !!apiService.auth.getCurrentUser(), 
        login, 
        register, 
        logout,
        updateUserData
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;