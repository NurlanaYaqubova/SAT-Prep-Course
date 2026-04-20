import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setResetToken } from "../../redux/slices/authSlice";
import "./forgot-password-page.scss";
import mathprepLogo from "./mathprep.png";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Email daxil edin");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Düzgün email formatı daxil edin");
      return;
    }

    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockResetToken = `mock-reset-${Date.now()}`;
      dispatch(setResetToken(mockResetToken));
      toast.success("Şifrə sıfırlama linki email-ə göndərildi!");
      navigate(`/email-sent?email=${encodeURIComponent(email)}&token=${mockResetToken}`);
    } catch (error) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="logo-section">
          <div className="logo">
            <img src={mathprepLogo} alt="" />
          </div>
          <h1>MathPrep</h1>
        </div>

        <div className="forgot-password-card">
          <div className="forgot-password-header">
            <h2>Password reset</h2>
          </div>

          <div className="forgot-password-content">
            <p className="forgot-password-description">
              Please enter your email. We'll send you a <br /> link to reset your password.
            </p>
            
            <form onSubmit={handleSubmit} className="forgot-password-form">
              <div className="input-group">
                <label htmlFor="forgot-email">Email address</label>
                <div className="input-wrapper">
                  <input
                    id="forgot-email"
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send reset link"}
              </button>
            </form>

            <div className="help-section">
              <p>Need Help? Try this</p>
              <a href="#" className="help-link">Help Center article</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
