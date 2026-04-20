import { useState } from "react";
import Step1 from "../steps/step1/Step1";
import Step3 from "../steps/step3/Step3";
import Step2 from "../steps/step2/Step2";
import Step4 from "../steps/step4/Step4";
import Step5 from "../steps/step5/Step5";
import styles from "./sing-up-wrapper.module.scss";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useSendOTPMutation, useValidateOTPMutation, useRegisterMutation } from "../../../redux/api/authApi";
import { setToken } from "../../../redux/slices/authSlice";
import { toast } from "react-toastify";

const SignUpWrapper = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    // Step 1
    name: "",
    surname: "",
    fatherName: "",
    birthDate: "",
    currentLevel: "",
    email: "",
    agreementAccepted: false,
    // Step 2
    code: "",
    // Step 3
    password: "",
    // Step 4 — ✅ ayrı card fieldləri
    cardNumber: "",
    cardExpDate: "",
    cardCvc: "",
    cardName: "",
    country: "",
    // Digər
    phoneNumber: "",
  });

  const [sendOTP] = useSendOTPMutation();
  const [validateOTP] = useValidateOTPMutation();
  const [register] = useRegisterMutation();

  const handleNext = async (dataFromStep1?: {
    name: string;
    surname: string;
    fatherName: string;
    birthDate: string;
    email: string;
    currentLevel: string;
    agreementAccepted?: boolean;
  }) => {
    // ── Step 1 ──────────────────────────────────────────────────────
    if (step === 1) {
      if (dataFromStep1) {
        setFormData((prev) => ({ ...prev, ...dataFromStep1 }));
      }
      const userEmail = (dataFromStep1?.email || formData.email || "").trim();
      if (!userEmail) {
        toast.error("Email yoxdur");
        return;
      }
      console.log("OTP göndərilir:", { email: userEmail });
      sendOTP({ userEmail })
        .unwrap()
        .then((res) => toast.info(`Test OTP: ${res.otp}`, { autoClose: 30000 }))
        .catch((error) => console.warn("OTP request error (proceeding anyway)", error));
      setStep((prev) => prev + 1);

    // ── Step 2 — OTP təsdiq ✅ ──────────────────────────────────────
    } else if (step === 2) {
      const otp = (formData.code || "").trim();
      if (!otp) {
        toast.error("Zəhmət olmasa kodu daxil edin");
        return;
      }
      const userEmail = (formData.email || "").trim();
      try {
        console.log("Validating OTP", { userEmail, otp });
        await validateOTP({ userEmail, otp }).unwrap();
        toast.success("Kod təsdiqləndi");
        setStep((prev) => prev + 1);
      } catch (error: any) {
        console.error("OTP təsdiq xətası:", error);
        const msg = error?.data?.message || "Kod yanlışdır";
        toast.error(msg);
      }

    // ── Step 4 — qeydiyyatı tamamla ────────────────────────────────
    } else if (step === 4) {
      try {
        const result = await register({
          name: formData.name,
          surname: formData.surname,
          fatherName: formData.fatherName,
          birthDate: formData.birthDate,
          email: formData.email,
          password: formData.password,
          currentLevel: formData.currentLevel,
          typeOfUser: "Student",
          phoneNumber: formData.phoneNumber || "+994501234567",
        }).unwrap();

        dispatch(setToken(result.token));
        toast.success("Qeydiyyat uğurla tamamlandı!");
        setStep((prev) => prev + 1);
        setTimeout(() => navigate("/signin"), 3000);
      } catch (error) {
        console.error("Register xətası:", error);
        toast.error("Qeydiyyat zamanı xəta baş verdi");
      }

    // ── Digər addımlar (Step 3, Step 5) ────────────────────────────
    } else {
      setStep((prev) => prev + 1);
    }
  };

  return (
    <div className={styles.wrapper}>
      {step === 1 && (
        <Step1
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
          step={step}
        />
      )}
      {step === 2 && (
        <Step2
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
          step={step}
        />
      )}
      {step === 3 && (
        <Step3
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
          step={step}
        />
      )}
      {step === 4 && (
        <Step4
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
          step={step}
        />
      )}
      {step === 5 && (
        <Step5
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
          step={step}
        />
      )}
    </div>
  );
};

export default SignUpWrapper;