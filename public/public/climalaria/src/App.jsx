import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useEffect } from "react";
import Loader from "@/components/Loader";
import { useAuthStore } from "./store/AuthStore";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Pages
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignupPage";
import LandingPage from "./pages/LandingPage";
import TeamPage from "./pages/TeamPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordSentPage from "./pages/ResetPasswordSentPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import EmailVerificationSuccess from "./pages/EmailVerificationSuccess";
import Dashboard from "@/pages/Dashboard";
import ConversationPage from "@/pages/ConversationPage";
import ProfilePage from "./pages/ProfilePage";
import AppLayout from "./components/AppLayout";
import { ThemeProvider } from "./components/ThemeContext";

const PublicRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const appIsLoading = useAuthStore((state) => state.appIsLoading);
  const storedUser = localStorage.getItem("user");

  if (isLoading || appIsLoading) return <Loader />;

  if (isAuthenticated || storedUser) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const appIsLoading = useAuthStore((state) => state.appIsLoading);
  const user = useAuthStore((state) => state.user);

  const storedUser = localStorage.getItem("user");

  if (isLoading || appIsLoading) return <Loader />;

  if (!isAuthenticated && !storedUser) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  const checkAuthStatus = useAuthStore((state) => state.checkAuthStatus);

  useEffect(() => {
    // Check authentication status when app loads
    checkAuthStatus();
  }, [checkAuthStatus]);

  const customThemes = {
    purple: "Purple Haze",
    blue: "Ocean Blue",
    green: "Forest Green",
  };

  return (
    <>
      <Router>
  <Routes>
    {/* Auth routes (no theme) */}
    <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignUpPage />} />
  
   

    {/* Themed routes */}
    <Route element={<ThemeProvider customThemes={customThemes}><Outlet /></ThemeProvider>}>
    <Route path="/team" element={<TeamPage />} />
    <Route path="/email-verified" element={<EmailVerificationSuccess />} />
     <Route path="/forgot-password" element={<ForgotPasswordPage />} />   
    <Route path="/reset-password-sent" element={<ResetPasswordSentPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
      {/* Dashboard (Homepage) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout showFooter={true}>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      {/* Conversation page */}
      <Route
        path="/conversation/:chatId"
        element={
          <ProtectedRoute>
            <AppLayout showFooter={true}>
              <ConversationPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      {/* Profile page */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout showFooter={false}>
              <ProfilePage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Route>

    {/* Legacy routes - redirect to new structure */}
    <Route path="/chat" element={<Navigate to="/dashboard" replace />} />
    <Route
      path="/chat/:chatId"
      element={
        <ProtectedRoute>
          <Navigate to={(params) => `/conversation/${params.chatId}`} replace />
        </ProtectedRoute>
      }
    />

    {/* Catch all - redirect to dashboard */}
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
</Router>
      <ToastContainer position="top-right" autoClose={5000} />
    </>
  );
}

export default App;
