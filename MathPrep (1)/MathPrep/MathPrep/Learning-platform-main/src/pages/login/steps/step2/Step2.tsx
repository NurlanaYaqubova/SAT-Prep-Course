import type { FormDataTypes } from "../../../../types/signUp";
import { useEffect, useState, type FC } from "react";
import "./step2.scss";
import ProgressStepper from "../../../../components/ui/progress-stepper/ProgressStepper";
import "react-datepicker/dist/react-datepicker.css";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { useSendOTPMutation } from "../../../../redux/api/authApi";

import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
type Step2Props = {
  formData: FormDataTypes;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: () => void;
  step: number;
};

const Step2: FC<Step2Props> = ({ formData, setFormData, onNext, step }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [cooldown, setCooldown] = useState<number>(0);
  const [sendOTP, { isLoading: isSending } ] = useSendOTPMutation();
  // Steps are internally handled by ProgressStepper component
  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev: FormDataTypes) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // On entering Step 2, automatically send OTP to the provided email
  useEffect(() => {
    const userEmail = (formData.email || "").trim();
    if (!userEmail) {
      setStatusType("error");
      setStatusMsg("Missing email. Go back and fill Step 1.");
      return;
    }
    let isActive = true;
    (async () => {
      try {
        console.log("Sending OTP (mount)", { userEmail });
        await sendOTP({ userEmail }).unwrap();
        if (!isActive) return;
        setStatusType("success");
        setStatusMsg("Code has been sent to your email.");
        setCooldown(120);
      } catch (err: any) {
        if (!isActive) return;
        const backendMsg = err?.data?.message || err?.error || "Could not send code. Please try resending.";
        const status = err?.status ? ` (status ${err.status})` : "";
        console.warn("OTP send (mount) failed:", err);
        setStatusType("error");
        setStatusMsg(`${backendMsg}${status}`);
      }
    })();
    return () => {
      isActive = false;
    };
  }, []);

  // Auto-hide status after 5 seconds
  useEffect(() => {
    if (!statusMsg) return;
    const id = setTimeout(() => setStatusMsg(""), 5000);
    return () => clearTimeout(id);
  }, [statusMsg]);

  // Cooldown countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((v) => v - 1), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  const handleResend = async () => {
    if (cooldown > 0 || isSending) return;
    const userEmail = (formData.email || "").trim();
    if (!userEmail) {
      setStatusType("error");
      setStatusMsg("Missing email. Go back and fill Step 1.");
      return;
    }
    try {
      console.log("Resending OTP", { userEmail });
      await sendOTP({ userEmail }).unwrap();
      setStatusType("success");
      setStatusMsg("Code resent. Please check your email.");
      setCooldown(120);
    } catch (err: any) {
      const backendMsg = err?.data?.message || err?.error || "Could not resend code. Please try again.";
      const status = err?.status ? ` (status ${err.status})` : "";
      console.warn("OTP resend failed:", err);
      setStatusType("error");
      setStatusMsg(`${backendMsg}${status}`);
    }
  };

  return (
    <div className="step2">
      <h2>
        <img src={logo} alt="Logo" />
        MathPrep
      </h2>
      <h3 className="step2_title">Verify code</h3>
      <p className="step2_switch">
        An authentication code has been sent to your email.
      </p>
      <ProgressStepper currentStep={step - 1} />

      <div className="step2_form">
        <div className={"step2_form_content"}>
          <label htmlFor="code">
            Code
            <div className={"inputbox"}>
              <input
                id="code"
                type={showPassword ? "text" : "password"}
                name="code"
                placeholder="Enter code"
                value={formData.code}
                onChange={handleChange}
              />
              {showPassword ? (
                <IoEyeOutline className="icon" onClick={togglePassword} />
              ) : (
                <IoEyeOffOutline className="icon" onClick={togglePassword} />
              )}
            </div>
          </label>
        </div>
        <div className="step2_form_bottom">
          <span>Didn't receive a code?</span>
          <button
            type="button"
            className="resend"
            onClick={handleResend}
            disabled={cooldown > 0 || isSending}
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend"}
          </button>
          {statusMsg && (
            <div className={`status ${statusType}`}>
              {statusMsg}
            </div>
          )}
          <button className="next" onClick={onNext} disabled={!formData.code}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step2;
