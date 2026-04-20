import { useState } from "react";
import styles from "./payment.module.scss";
import PaymentForm from "./sections/payment-form/PaymentForm";
import PaymentSummary from "./sections/payment-summary/PaymentSummary";
import CircularProgress from "@mui/material/CircularProgress";
import paymentSuccessGif from "../../assets/paymentImages/payment-succes-gif.gif";
import { Link } from "react-router";
import { motion } from "framer-motion";
import type { Course } from "../../types/course";
import VerifyOTP from "./sections/verify-otp/VerifyOTP";

const Payment = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const steps = ["Payment Info", "Verification", "Pay"];
  const handlePay = () => {
    setIsProcessing(true);
    if (step === 0) {
      setStep(1);
    }
    if (step === 1) {
      setStep(2);
    }
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className={styles.loader}>
        <h3>Thank You For Your Purchase</h3>
        <div className={styles.loader_successgif}>
          <img src={paymentSuccessGif} alt="Payment success" />
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, delay: 1 }}
          >
            <Link to={"/user-dashboard"}>
              <button>Go to Courses</button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className={styles.loader}>
        <CircularProgress
          size={60}
          className={styles.loader_item}
          sx={{ color: "green" }}
        />
      </div>
    );
  }

  console.log(step);

  return (
    <div className={styles.payment}>
      {(step === 0 || step === 2) && (
        <div className={styles.payment_container}>
          <PaymentForm
            handlePay={handlePay}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            isVerified={isVerified}
            setIsVerified={setIsVerified}
            setStep={setStep}
            step={step}
            steps={steps}
          />
          <PaymentSummary selectedCourse={selectedCourse} />
        </div>
      )}
      {step === 1 && (
        <div className={styles.payment_container}>
          <VerifyOTP
            isVerified={isVerified}
            setIsVerified={setIsVerified}
            setStep={setStep}
            step={step}
            steps={steps}
          />
        </div>
      )}
    </div>
  );
};

export default Payment;
