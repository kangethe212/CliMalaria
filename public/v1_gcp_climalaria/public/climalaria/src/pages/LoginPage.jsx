import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../components/ui/button";
import { useAuthStore } from "../store/AuthStore";
import { Eye, EyeOff } from "lucide-react";
import EnhancedSidebar from "../components/EnhancedSidebar";
import { toast } from "react-toastify";
import { ArrowLeft } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Authentication state
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const login = useAuthStore((state) => state.login);
  const loginWithGoogle = useAuthStore((state) => state.loginWithGoogle);
  const loginWithMicrosoft = useAuthStore((state) => state.loginWithMicrosoft);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    // Redirect if user is already authenticated
    if (isAuthenticated) {
      navigate("/chat");
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success("Login successful!");
      navigate("/chat");
    } catch (error) {
      console.error("Login failed:", error);

      let errorMessage = "Login failed. Please try again.";

      if (error.message === "email-not-verified") {
        errorMessage =
          "Please verify your email before logging in. A verification link has been sent to your email address.";
      } else if (error.message.includes("auth/invalid-credential")) {
        errorMessage = "Invalid email or password";
      } else if (error.message.includes("auth/user-not-found")) {
        errorMessage = "No account found with this email";
      } else if (error.message.includes("auth/too-many-requests")) {
        errorMessage = "Too many failed login attempts. Please try again later";
      }

      toast.error(errorMessage, { autoClose: 5000 });
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success("Successfully logged in with Google!");
      navigate("/chat");
    } catch (error) {
      console.error("Google login failed:", error);

      if (error.message === "email-not-verified") {
        toast.info(
          "Please check your email to verify your account before logging in.",
          { autoClose: 6000 }
        );
      } else {
        toast.error("Google login failed. Please try again.");
      }
    }
  };

  const handleMicrosoftLogin = async () => {
    try {
      await loginWithMicrosoft();
      toast.success("Successfully logged in with Microsoft!");
      navigate("/chat");
    } catch (error) {
      console.error("Microsoft login failed:", error);

      if (error.message === "email-not-verified") {
        toast.info(
          "Please check your email to verify your account before logging in.",
          { autoClose: 6000 }
        );
      } else {
        toast.error("Microsoft login failed. Please try again.");
      }
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Enhanced Left Panel - Branding with rotating background images */}
      <EnhancedSidebar pageName="login" />

      {/* Right panel - Login form with scroll capability */}
      <div className="w-full md:w-1/2 overflow-y-auto">
        <div className="min-h-screen flex flex-col justify-center items-center p-8">
          <div className="w-full max-w-md">
            <div className="md:hidden mb-10 flex justify-center">
              <div className="flex items-center">
                <svg
                  className="w-8 h-8 text-blue-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 3L4 9V21H20V9L12 3Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="ml-2 text-xl font-semibold text-blue-600">
                  Climalaria
                </span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">Log in</h2>
            <p className="text-gray-600 mb-8">
              Welcome back! Please enter your details to access malaria
              insights.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                  className={`w-full px-4 py-3 bg-white rounded-lg border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>
                  <div className="text-sm mt-3">
                    <button
                      type="button"
                      onClick={() => navigate("/forgot-password")}
                      className={`font-medium bg-white text-blue-600 hover:text-blue-500`}
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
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
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Remember me
                </label>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {isLoading ? "Signing in..." : "Sign in"}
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
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                disabled={isLoading}
>
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span className="text-gray-700 font-medium">Sign in with Google</span>
              </button>
              </div>

          
              {/* <button
                  type="button"
                  onClick={handleMicrosoftLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                  disabled={isLoading}
                >
                <svg className="w-5 h-5" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#f35325" d="M1 1h10v10H1z"/>
                  <path fill="#81bc06" d="M12 1h10v10H12z"/>
                  <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                  <path fill="#ffba08" d="M12 12h10v10H12z"/>
                </svg>
                <span className="text-gray-700 font-medium">Sign in with Microsoft</span>
              </button> 
            </div>
              */}

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="text-blue-600 font-medium hover:text-blue-800"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </button>
              </p>
            </div>
                 <div className="mt-3">
              <button
                type="button"
                onClick={() => navigate("/")}
                className={`font-medium bg-white text-blue-600 hover:text-blue-500`}
              >
                <span className="flex items-center gap-2">
                  <ArrowLeft size={18} /> Back to Homepage
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
