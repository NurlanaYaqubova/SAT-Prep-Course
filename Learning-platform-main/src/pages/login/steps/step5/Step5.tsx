import type { FormDataTypes } from "../../../../types/signUp";
import type { FC } from "react";
import "./step5.scss";
import ProgressStepper from "../../../../components/ui/progress-stepper/ProgressStepper";
import "react-datepicker/dist/react-datepicker.css";
import { Link } from "react-router";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { MdOutlineDone } from "react-icons/md";
type Step5Props = {
  formData: FormDataTypes;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: () => void;
  step: number;
};

const Step5: FC<Step5Props> = ({ formData, setFormData, onNext, step }) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev: FormDataTypes) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="step5">
      <h2>
        <img src={logo} alt="" />
        MathPrep
      </h2>
      <h3 className="step5_title">Welcome</h3>
      <p className="step5_switch">
        Your Free trial ends in
        <span>7 days </span>
      </p>
      <ProgressStepper currentStep={step - 1} />
      <div className="step5_form">
        <div className={"step5_form_content"}>
          <div className="successfuly">
            <MdOutlineDone className={"icon"} />
          </div>
          <div className="bottom">
            <p>You'r successfully registered</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step5;
