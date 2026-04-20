import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { IoCheckmarkCircle } from "react-icons/io5";
import { toast } from "react-toastify";
import "./email-sent-page.scss";
import mathprepLogo from "./mathprep.png";

const EmailSentPage = () => {
  const [isResending, setIsResending] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const handleResend = async () => {
    setIsResending(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Link yenidən göndərildi!");
      navigate(`/reset-password?email=${encodeURIComponent(email)}&token=${token}`);
    } catch (error) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="email-sent-page">
      <div className="email-sent-container">
        <div className="logo-section">
          <div className="logo">
            <img src={mathprepLogo} alt="" />
          </div>
          <h1>MathPrep</h1>
        </div>

        <div className="email-sent-card">
          <div className="email-sent-header">
            <h2>Password reset</h2>
          </div>

          <div className="email-sent-content">
            <p className="email-sent-description">
              Please enter your email. We'll send you a <br /> link to reset your password.
            </p>
            
            <form className="email-sent-form">
              <div className="input-group">
                <label htmlFor="email-sent-email">Email address</label>
                <div className="input-wrapper">
                  <input
                    id="email-sent-email"
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    readOnly
                  />
                </div>
              </div>
              
              <button
                type="button"
                className="resend-btn"
                onClick={handleResend}
                disabled={isResending}
              >
                {isResending ? "Sending..." : "Resend link"}
              </button>
            </form>

            <div className="success-message">
              <div className="success-icon">
                <IoCheckmarkCircle />
              </div>
              <p className="success-text">
                If there is an account associated with this email address, a message with instructions on how to reset the password will be sent shortly.
              </p>
            </div>
          </div>

          <div className="help-section">
            <p>Need Help? Try this</p>
            <a href="#" className="help-link">Help Center article</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSentPage;
