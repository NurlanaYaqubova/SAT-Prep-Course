import { useState, type FC } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./step3.scss";
import ProgressStepper from "../../../../components/ui/progress-stepper/ProgressStepper";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { calculatePasswordStrength } from "../../../../hooks/calculatePasswordStrength";
import PasswordStrength from "../../../../components/ui/passwordStrength/PasswordStrength";

type Step3Props = {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: () => void;
  step: number;
};

type Step3FormFields = {
  password: string;
  repeatPassword: string;
  agreementAccepted: boolean;
};

const schema = yup.object().shape({
  password: yup
    .string()
    .required("Password is required.")
    .min(8, "Password must contain between 8 and 72 characters.")
    .max(72, "Password must contain between 8 and 72 characters."),
  repeatPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match.")
    .required("Repeat password is required."),
  agreementAccepted: yup
    .boolean()
    .oneOf([true], "Agreement must be accepted.")
    .required(),
});

const Step3: FC<Step3Props> = ({ formData, setFormData, onNext, step }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const steps = [
    { title: "General Details" },
    { title: "Verification" },
    { title: "Password" },
    { title: "Card details" },
    { title: "Confirmation" },
  ];
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<Step3FormFields>({
    resolver: yupResolver(schema),
    defaultValues: {
      password: formData.password || "",
      repeatPassword: "",
      agreementAccepted: formData.agreementAccepted || false,
    },
  });

  const passwordValue = watch("password");
  const strength = calculatePasswordStrength(passwordValue || "");

  const onSubmit = (data: Step3FormFields) => {
    setFormData((prev: any) => ({
      ...prev,
      password: data.password,
      agreementAccepted: data.agreementAccepted,
    }));
    onNext();
  };

  return (
    <div className="step3">
      <h2>
        <img src={logo} alt="logo" />
        MathPrep
      </h2>
      <h3 className="step3_title">Password Confirmation</h3>
      <p className="step3_switch">
        Password must contain between 8 and 72 characters.
      </p>

      <ProgressStepper currentStep={step - 1} steps={steps}/>
      <form className="step3_form" onSubmit={handleSubmit(onSubmit)}>
        <div className="step3_form_content">
          <label htmlFor="password">
            Password{errors.password && <span className="error">*</span>}
            <div className="inputbox">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password")}
              />
              {showPassword ? (
                <IoEyeOutline
                  className="icon"
                  onClick={() => setShowPassword((prev) => !prev)}
                />
              ) : (
                <IoEyeOffOutline
                  className="icon"
                  onClick={() => setShowPassword((prev) => !prev)}
                />
              )}
            </div>
          </label>

          <label htmlFor="repeatPassword">
            Repeat Password
            {errors.repeatPassword && <span className="error">*</span>}
            <div className="inputbox">
              <input
                id="repeatPassword"
                type={showRepeatPassword ? "text" : "password"}
                placeholder="Password"
                {...register("repeatPassword")}
              />
              {showRepeatPassword ? (
                <IoEyeOutline
                  className="icon"
                  onClick={() => setShowRepeatPassword((prev) => !prev)}
                />
              ) : (
                <IoEyeOffOutline
                  className="icon"
                  onClick={() => setShowRepeatPassword((prev) => !prev)}
                />
              )}
            </div>
          </label>

          <p className="strength">Password strength</p>
          <PasswordStrength strength={strength} />
        </div>
        <div className="errors">
          {errors.password && (
            <span className="errors_error">{errors.password?.message}</span>
          )}
          {errors.repeatPassword && (
            <span className="errors_error">
              {errors.repeatPassword.message}
            </span>
          )}
        </div>
        <div className="step3_form_bottom">
          <label className="step3_form_bottom_checkbox">
            <input type="checkbox" {...register("agreementAccepted")} />
            By creating an account, you agree to our
            <span> Privacy Policy</span>,<span> Terms and Conditions</span>, and
            <span> Notification Settings</span>
            {errors.agreementAccepted && <p className="error">*</p>}
          </label>

          <button type="submit">Next</button>
        </div>
      </form>
    </div>
  );
};

export default Step3;
