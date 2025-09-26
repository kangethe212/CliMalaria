import { useNavigate } from "react-router-dom";
import { Button } from '../components/ui/button'

function EmailVerificationSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-4">Email Verified!</h1>
        <p className="text-center mb-6">
          Your email has been successfully verified. You can now log in to your account.
        </p>
        <Button 
          className="w-full" 
          onClick={() => navigate("/login")}
        >
          Go to Login
        </Button>
      </div>
    </div>
  );
}

export default EmailVerificationSuccess;