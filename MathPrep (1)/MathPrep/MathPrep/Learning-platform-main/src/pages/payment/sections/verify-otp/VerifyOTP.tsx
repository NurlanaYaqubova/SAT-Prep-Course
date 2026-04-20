import React, { useState } from "react";
import styles from "./verify-otp.module.scss";
import PaymentStepsProgress from "../../../../components/ui/paymentStepsProgress/PaymentStepsProgress";

type VerifyProps = {
  isVerified: boolean;
  setIsVerified: (value: boolean) => void;
  setStep: (value: 0 | 1 | 2) => void;
  step: 0 | 1 | 2;
  steps: string[];
};

const VerifyOTP: React.FC<VerifyProps> = ({
  isVerified,
  setIsVerified,
  setStep,
  step,
  steps,
}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // autofocus to the next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    const allFilled = otp.every((digit) => digit !== "");
    if (allFilled) {
      setIsVerified(true);
      setStep(2);
    }
  };

  return (
    <div className={styles.verify}>
      <h2 className={styles.verify_title}>OTP Verification</h2>
      <PaymentStepsProgress steps={steps} step={step} />
      <p className={styles.verify_text}>
        An OTP code has been sent to phone number +994 50 000 00 00. Please
        enter it below.
      </p>

      <div className={styles["pin-entry"]}>
        <div className={styles["pin-entry_inputs"]}>
          {otp.map((value, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              maxLength={1}
              value={value}
              onChange={(e) => handleInput(e, i)}
            />
          ))}
        </div>
      </div>

      <button onClick={handleVerify}>Verify OTP</button>

      <span>
        Your personal data will be used to process your order, support your
        experience throughout this website, and for other purposes described in
        our privacy policy.
      </span>
    </div>
  );
};

export default VerifyOTP;
