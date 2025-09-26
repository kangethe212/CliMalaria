import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  updateProfile as firebaseUpdateProfile, 
  sendEmailVerification, 
  signInWithPopup, 
  updateEmail, 
  updatePassword, 
  reauthenticateWithCredential, 
  EmailAuthProvider, 
  sendPasswordResetEmail, 
  confirmPasswordReset
} from 'firebase/auth';
import { auth, googleProvider, microsoftProvider } from './firebaseConfig';

// Helper to get stored user
const getStoredUser = () => {
  const userJson = localStorage.getItem('user');
  return userJson ? JSON.parse(userJson) : null;
};

const apiService = {
  auth: {
    login: async (email, password) => {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        
        // Check if email is verified
        if (!userCredential.user.emailVerified) {
          // Optionally send another verification email
          await sendEmailVerification(userCredential.user);
          
          // Sign out the user immediately
          await signOut(auth);
          
          throw new Error("email-not-verified");
        }
        
        const user = {
          id: userCredential.user.uid,
          name: userCredential.user.displayName || 'User',
          email: userCredential.user.email,
          emailVerified: true,
          role: 'user'
        };
        
        localStorage.setItem('user', JSON.stringify(user));
        return { user };
      } catch (error) {
        console.error('Login error:', error);
        throw error;
      }
    },
    
    register: async (userData) => {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth, 
          userData.email, 
          userData.password
        );
        
        // Update profile with display name
        await firebaseUpdateProfile(userCredential.user, {
          displayName: userData.name
        });
        
        // Send verification email
        await sendEmailVerification(userCredential.user);
       
        await signOut(auth)
        const user = {
          id: userCredential.user.uid,
          name: userData.name,
          email: userData.email,
          emailVerified: false,
          role: 'user'
        };
        
        // We won't store user in localStorage yet since they need to verify email
        
        return { user, verificationEmailSent: true };
      } catch (error) {
        console.error('Registration error:', error);
        throw error;
      }
    },
    signInWithGoogle: async () => {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        
        // Get user info
        const user = {
          id: result.user.uid,
          name: result.user.displayName || 'User',
          email: result.user.email,
          emailVerified: result.user.emailVerified,
          role: 'user'
        };
        
        // Store user in localStorage only if email is verified
        if (user.emailVerified) {
          localStorage.setItem('user', JSON.stringify(user));
          return { user };
        } else {
          // Send verification email if needed
          await sendEmailVerification(result.user);
          
          // Sign out if email not verified
          await signOut(auth);
          throw new Error("email-not-verified");
        }
      } catch (error) {
        console.error('Google sign-in error:', error);
        throw error;
      }
    },
    
    signInWithMicrosoft: async () => {
      try {
        const result = await signInWithPopup(auth, microsoftProvider);
        
        // Get user info
        const user = {
          id: result.user.uid,
          name: result.user.displayName || 'User',
          email: result.user.email,
          emailVerified: result.user.emailVerified,
          role: 'user'
        };
        
        // Store user in localStorage only if email is verified
        if (user.emailVerified) {
          localStorage.setItem('user', JSON.stringify(user));
          return { user };
        } else {
          // Send verification email if needed
          await sendEmailVerification(result.user);
          
          // Sign out if email not verified
          await signOut(auth);
          throw new Error("email-not-verified");
        }
      } catch (error) {
        console.error('Microsoft sign-in error:', error);
        throw error;
      }
    },
    getUser:
    async function getUserRole(user) {
      if (!user) return 'user';
      
      try {
        const idTokenResult = await user.getIdTokenResult();
        return idTokenResult.claims.role || 'user';
      } catch (error) {
        console.error('Error getting role:', error);
        return 'user';
      }
    },
    forgotPassword: async (email) => {
      try {
        await sendPasswordResetEmail(auth, email);
        return { success: true };
      } catch (error) {
        console.error('Password reset error:', error);
        throw error;
      }
    },
    
    confirmReset: async (oobCode, newPassword) => {
      try {
        await confirmPasswordReset(auth, oobCode, newPassword);
        return { success: true };
      } catch (error) {
        console.error('Password reset confirmation error:', error);
        throw error;
      }
    },
    logout: async () => {
      try {
        await signOut(auth);
        localStorage.removeItem('user');
      } catch (error) {
        console.error('Logout error:', error);
        throw error;
      }
    },
    
    getCurrentUser: () => {
      return getStoredUser();
    },
    
    isAuthenticated: () => {
      return auth.currentUser !== null || getStoredUser() !== null;
    }
  },
 
  // Profile API methods
  profile: {
    // Keep your existing getProfile method
  
    updateProfile: async (data) => {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('Authentication required');
      }
      
      try {
        // Update displayName
        if (data.username) {
          await firebaseUpdateProfile(user, {
            displayName: data.username
          });
        }
        
        // Update email if changed
        if (data.email && data.email !== user.email) {
          await updateEmail(user, data.email);
        }
        
        // Get updated user data
        const updatedUser = {
          id: user.uid,
          name: data.username || user.displayName,
          email: data.email || user.email,
          emailVerified: user.emailVerified,
          role: 'user' // Consider fetching real role
        };
        
        // Update in localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        return { success: true, user: updatedUser };
      } catch (error) {
        console.error('Profile update error:', error);
        throw error;
      }
    },
    
    changePassword: async (currentPassword, newPassword) => {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('Authentication required');
      }
      
      try {
        // First reauthenticate the user
        const credential = EmailAuthProvider.credential(
          user.email,
          currentPassword
        );
        
        await reauthenticateWithCredential(user, credential);
        
        // Then change the password
        await updatePassword(user, newPassword);
        
        return { success: true };
      } catch (error) {
        console.error('Password change error:', error);
        throw error;
      }
    }
  }
};

export default apiService;