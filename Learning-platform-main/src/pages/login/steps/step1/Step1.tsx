import type { FormDataTypes } from "../../../../types/signUp";
import type { FC } from "react";
import "./step1.scss";
import ProgressStepper from "../../../../components/ui/progress-stepper/ProgressStepper";
import { Link } from "react-router";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
 
type Step1Props = {
  formData: FormDataTypes;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: (data: Step1FormFields) => void;
  step: number;
};

const schema = yup.object().shape({
  name: yup.string().required(),
  surname: yup.string().required(),
  fatherName: yup.string().required(),
  birthDate: yup.string().required(),
  email: yup
    .string()
    .required("required")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "invalid"),
  currentLevel: yup.string().required(),
  agreementAccepted: yup
    .boolean()
    .oneOf([true], "You must accept the agreement"),
});

type Step1FormFields = {
  name: string;
  surname: string;
  fatherName: string;
  birthDate: string;
  email: string;
  currentLevel: string;
  agreementAccepted?: boolean;
};

const Step1: FC<Step1Props> = ({ formData, setFormData, onNext, step }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: formData,
    mode: "onChange",
  });

  const onSubmit = (data: Step1FormFields) => {
    setFormData((prev: Step1FormFields) => ({ ...prev, ...data }));
    onNext(data);
  };

  // Steps are internally handled by ProgressStepper component

  return (
    <div className="step1">
      <h2>
        <img src={logo} alt="" />
        MathPrep
      </h2>
      <h3 className="step1_title">Sign up to MathPrep</h3>
      <p className="step1_switch">
        Already have an account?
        <Link to={"/signin"}>
          <span> Sign in</span>
        </Link>
      </p>
      <ProgressStepper currentStep={step - 1} />

      <form className="step1_form" onSubmit={handleSubmit(onSubmit)}>
        <div className="step1_form_content">
          <label htmlFor="name">
            {errors.name ? <p className="error">Name *</p> : <p>Name</p>}
            <input
              id="name"
              type="text"
              placeholder="Enter name"
              {...register("name")}
            />
          </label>

          <label htmlFor="surname">
            {errors.surname ? (
              <p className="error">Surname *</p>
            ) : (
              <p>Surname</p>
            )}
            <input
              type="text"
              placeholder="Enter surname"
              {...register("surname")}
            />
          </label>

          <label htmlFor="fatherName">
            {errors.fatherName ? (
              <p className="error">Father name *</p>
            ) : (
              <p>Father name</p>
            )}
            <input
              type="text"
              placeholder="Enter father name"
              {...register("fatherName")}
            />
          </label>

          <label htmlFor="birthDate">
            {errors.birthDate ? (
              <p className="error">Birth date *</p>
            ) : (
              <p>Birth date</p>
            )}
            <input
              type="date"
              placeholder="Enter birth date"
              {...register("birthDate")}
            />
          </label>

          <label htmlFor="email">
            {errors.email?.message === "required" && isSubmitted ? (
              <p className="error">Email address *</p>
            ) : (
              <p>Email address</p>
            )}
            <input
              type="text"
              placeholder="Enter email address"
              {...register("email")}
            />
            {errors.email?.message === "invalid" && (
              <span className="invalid">Invalid email address.</span>
            )}
          </label>

          <label htmlFor="currentLevel">
            {errors.currentLevel ? (
              <p className="error">Current Level *</p>
            ) : (
              <p>Current Level</p>
            )}
            <select {...register("currentLevel")}>
              <option value="">Select level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </label>
        </div>

        <div className="step1_form_bottom">
          <label className="step1_form_bottom_checkbox">
            <input type="checkbox" {...register("agreementAccepted")} />
            By creating an account, you agree to our
            <a href="#"> Privacy Policy</a>,
            <a href="#"> Terms and Conditions</a> and
            <a href="#"> Notification Settings</a>
            {errors.agreementAccepted && <span className="error"> *</span>}
          </label>

          <button type="submit">Next</button>
        </div>
      </form>
    </div>
  );
};

export default Step1;
