import { useState } from "react";
import "./sing-in.scss";
import "react-datepicker/dist/react-datepicker.css";
import logo from "../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../../../redux/api/authApi";
import { setToken } from "../../../redux/slices/authSlice";
import { toast } from "react-toastify";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  // Forgot Password handler
  const handleForgotPasswordClick = () => {
    navigate("/forgot-password");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Email və şifrə daxil edin");
      return;
    }

    try {
      const result = await login({ 
        username: email, 
        password: password 
      }).unwrap();
      
      dispatch(setToken(result.token));
      
      // Remember me seçimi varsa, token-i daha uzun müddətə saxlayırıq
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
      
      toast.success("Uğurla daxil oldunuz!");
      navigate("/user-dashboard");
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error("Email və ya şifrə yanlışdır");
    }
  };

  return (
    <div className="wrapper">
      <div className="signin">
        <h2>
          <img src={logo} alt="Logo" />
          MathPrep
        </h2>
        <h3 className="signin_title">Let's Sign You In</h3>
        <p className="signin_switch">
          Already have an account?
          <Link to={"/signup"}>
            <span> Sign in</span>
          </Link>
        </p>

        <form className="signin_form" onSubmit={handleLogin}>
          <div className={"signin_form_content"}>
            <label htmlFor="email">
              Email Address
              <div className={"inputbox"}>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </label>
            <label htmlFor="password">
              Password
              <div className={"inputbox"}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {showPassword ? (
                  <IoEyeOutline className="icon" onClick={togglePassword} />
                ) : (
                  <IoEyeOffOutline className="icon" onClick={togglePassword} />
                )}
              </div>
            </label>
          </div>
          <div className="signin_form_bottom">
            <div className="checkbox">
              <input 
                type="checkbox" 
                id="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="checkbox">Remember Me</label>
            </div>
            <span onClick={handleForgotPasswordClick} style={{ cursor: 'pointer' }}>Forgot Password</span>
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>

    </div>
  );
};

export default SignIn;
