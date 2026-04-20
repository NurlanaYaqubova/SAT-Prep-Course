import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import { clearResetToken } from "../../redux/slices/authSlice";
import type { RootState } from "../../redux/store";
import "./reset-password-page.scss";
import mathprepLogo from "./mathprep.png";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const urlToken = searchParams.get("token") || "";
  const resetToken = useSelector((state: RootState) => state.authReducer.resetToken);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleRepeatPassword = () => {
    setShowRepeatPassword((prev) => !prev);
  };

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = calculatePasswordStrength(password);
  const strengthLabels = ["Very weak", "Weak", "Medium", "Strong", "Very strong"];
  const strengthColors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || !repeatPassword) {
      toast.error("Bütün sahələri doldurun");
      return;
    }

    if (password !== repeatPassword) {
      toast.error("Şifrələr uyğun gəlmir");
      return;
    }

    if (password.length < 8) {
      toast.error("Şifrə ən azı 8 simvol olmalıdır");
      return;
    }

    if (!urlToken || urlToken !== resetToken) {
      toast.error("Keçidin müddəti bitib. Zəhmət olmasa yenidən cəhd edin.");
      navigate("/forgot-password");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      dispatch(clearResetToken());
      toast.success("Şifrə uğurla dəyişdirildi!");
      navigate("/signin");
    } catch (error) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">
        <div className="logo-section">
          <div className="logo">
           <img src={mathprepLogo} alt="" />
          </div>
          <h1>MathPrep</h1>
        </div>

        <div className="reset-password-card">
          <div className="reset-password-header">
            <h2>Reset your password</h2>
          </div>

          <div className="reset-password-content">
            <p className="reset-password-description">
              You can set a new password for your <br /> <b>Mathprep</b> account here
            </p>
            
            <form onSubmit={handleSubmit} className="reset-password-form">
              <div className="input-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  {showPassword ? (
                    <IoEyeOutline className="eye-icon" onClick={togglePassword} />
                  ) : (
                    <IoEyeOffOutline className="eye-icon" onClick={togglePassword} />
                  )}
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="repeat-password">Repeat Password</label>
                <div className="input-wrapper">
                  <input
                    id="repeat-password"
                    type={showRepeatPassword ? "text" : "password"}
                    placeholder="Repeat password"
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    required
                  />
                  {showRepeatPassword ? (
                    <IoEyeOutline className="eye-icon" onClick={toggleRepeatPassword} />
                  ) : (
                    <IoEyeOffOutline className="eye-icon" onClick={toggleRepeatPassword} />
                  )}
                </div>
              </div>

              {password && (
                <div className="password-strength">
                  <label>Password strength</label>
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`strength-segment ${
                          level <= passwordStrength ? "filled" : ""
                        }`}
                        style={{
                          backgroundColor: level <= passwordStrength 
                            ? strengthColors[passwordStrength - 1] 
                            : "#e5e7eb"
                        }}
                      />
                    ))}
                  </div>
                  <span className="strength-label">
                    {passwordStrength > 0 ? strengthLabels[passwordStrength - 1] : ""}
                  </span>
                </div>
              )}
              
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isLoading || passwordStrength < 3}
              >
                {isLoading ? "Changing..." : "Change password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
