import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../components/ui/button";
import { useAuthStore } from "../store/AuthStore";
import { Eye, EyeOff } from "lucide-react";
import { toast } from 'react-toastify'
import { ArrowLeft } from "lucide-react";
import EnhancedSidebar from "../components/EnhancedSidebar";

const signupSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password")
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Authentication state
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isLoading = useAuthStore(state => state.isLoading);
  const signUp = useAuthStore(state => state.signUp);
  const loginWithGoogle= useAuthStore(state => state.loginWithGoogle)
  const loginWithMicrosoft = useAuthStore(state => state.loginWithMicrosoft)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/chat");
    }
  }, [isAuthenticated, navigate]);
  
  const handleGoogleSignUp = async () => {
    try {
      await loginWithGoogle();
      toast.success("Successfully signed in with Google!");
      navigate("/chat");
    } catch (error) {
      console.error("Google sign-in failed:", error);
      
      if (error.message === "email-not-verified") {
        toast.info(
          "Please check your email to verify your account before logging in.",
          { autoClose: 6000 }
        );
        navigate("/login");
      } else {
        toast.error("Google sign-in failed. Please try again.");
      }
    }
  };
  
  const handleMicrosoftSignUp = async () => {
    try {
      await loginWithMicrosoft();
      toast.success("Successfully signed in with Microsoft!");
      navigate("/chat");
    } catch (error) {
      console.error("Microsoft sign-in failed:", error);
      
      if (error.message === "email-not-verified") {
        toast.info(
          "Please check your email to verify your account before logging in.",
          { autoClose: 6000 }
        );
        navigate("/login");
      } else {
        toast.error("Microsoft sign-in failed. Please try again.");
      }
    }
  };

  const onSubmit = async (data) => {
    try {
      await signUp(data);
      toast.success(
        "Account created! Please check your email to verify your account before logging in.",
        { autoClose: 6000 }
      );
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      
      // Handle specific error messages
      let errorMessage = "Registration failed. Please try again.";
      
      if (error.message) {
        if (error.message.includes("auth/email-already-in-use")) {
          errorMessage = "This email is already registered";
        } else if (error.message.includes("auth/invalid-email")) {
          errorMessage = "Please provide a valid email address";
        } else if (error.message.includes("auth/weak-password")) {
          errorMessage = "Password is too weak. Please use a stronger password";
        }
      }
      
      toast.error(errorMessage);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Enhanced Left Panel - Branding with rotating background images */}
      <EnhancedSidebar pageName="signup" />
      
      {/* Right panel - Signup form with scroll capability */}
      <div className="w-full md:w-1/2 overflow-y-auto">
        <div className="min-h-screen flex flex-col justify-center items-center p-8">
          <div className="w-full max-w-md">
            <div className="md:hidden mb-10 flex justify-center">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3L4 9V21H20V9L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="ml-2 text-xl font-semibold text-blue-600">Climalaria</span>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Create an account</h2>
            <p className="text-gray-600 mb-8">Join us today to access malaria prediction insights for Kenyan counties.</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  {...register("username")}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.username ? "border-red-500" : "border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                  disabled={isLoading}
                />
                {errors.username && (
                  <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    {...register("password")}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    {...register("confirmPassword")}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.confirmPassword ? "border-red-500" : "border-gray-300"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
              </div>
              
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {isLoading ? "Creating account..." : "Sign up"}
              </Button>
            </form>
         
            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <div className="px-4 text-sm text-gray-500">OR</div>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            
            <div className="space-y-3">
               <button
    type="button"
    onClick={handleGoogleSignUp}
    className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
    disabled={isLoading}
  >
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span className="text-gray-700 font-medium">Sign up with Google</span>
              </button> 
              </div>
              {/* <button
    type="button"
    onClick={handleMicrosoftSignUp}
    className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
    disabled={isLoading}
  >
                <svg className="w-5 h-5" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#f35325" d="M1 1h10v10H1z"/>
                  <path fill="#81bc06" d="M12 1h10v10H12z"/>
                  <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                  <path fill="#ffba08" d="M12 12h10v10H12z"/>
                </svg>
                <span className="text-gray-700 font-medium">Sign up with Microsoft</span>
              </button> */}
                     <div className="mt-3">
               <button
                type="button"
                onClick={() => navigate("/")}
                className={`font-medium bg-white text-blue-600 hover:text-blue-500`}
              >
                <span className="flex items-center gap-2">
                   <ArrowLeft size={18} />  Back to Homepage
                </span>
              </button>
              </div>     
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <button 
                  type="button"
                  className="text-blue-600 font-medium hover:text-blue-800"
                  onClick={() => navigate("/login")}
                >
                  Log in
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;