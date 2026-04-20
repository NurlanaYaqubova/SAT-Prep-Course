import type { FormDataTypes } from "../../../../types/signUp";
import type { FC } from "react";
import "./step4.scss";
import ProgressStepper from "../../../../components/ui/progress-stepper/ProgressStepper";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Link } from "react-router";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";

type Step4Props = {
  formData: FormDataTypes;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: () => void;
  step: number;
};

const Step4: FC<Step4Props> = ({ formData, setFormData, onNext, step }) => {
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
    <div className="step4">
      <h2>
        <img src={logo} alt="" />
        MathPrep
      </h2>
      <h3 className="step4_title">Payment Information</h3>
      <p className="step4_switch">
        Enter your payment details to complete registration.
      </p>
      <ProgressStepper currentStep={step - 1} />
      <div className="step4_form">
        <div className={"step4_form_content"}>
          <label htmlFor="card-number">
            Card Number
            <input
              id="card-number"
              type="text"
              name="name"
              placeholder="Enter card number"
              value={formData.name}
              onChange={handleChange}
            />
          </label>

          <label htmlFor="exp-date">
            Exp.Date
            <input
              id="exp-date"
              type="text"
              name="surname"
              placeholder="MM/YY"
              value={formData.surname}
              onChange={handleChange}
            />
          </label>
          
          <label htmlFor="cvc">
            CVC
            <input
              id="cvc"
              type="text"
              name="fatherName"
              placeholder="Enter CVC"
              value={formData.fatherName}
              onChange={handleChange}
            />
          </label>
          
          <label htmlFor="name-on-card">
            Name on Card
            <input
              id="name-on-card"
              type="text"
              name="birthDate"
              placeholder="Enter name on card"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </label>
        </div>
        <div className="step4_form_bottom">
          <label htmlFor="country" className="region-select">
            Country or Region
            <select
              id="country"
              name="currentLevel"
              value={formData.currentLevel}
              onChange={handleChange}
            >
              <option value="">Select country</option>
              <option value="US">United States</option>
              <option value="AZ">Azerbaijan</option>
              <option value="RU">Russia</option>
              <option value="TR">Turkey</option>
            </select>
          </label>
          <label className="step4_form_bottom_checkbox">
            <input
              type="checkbox"
              name="agreementAccepted"
              checked={formData.agreementAccepted || false}
              onChange={handleChange}
            />
            Securely save my information for 1-click checkout
            <a href="#">Privacy Policy </a>
            <a href="#">Terms and Conditions </a> and
            <a href="#"> Notification Settings </a>
          </label>

          <button onClick={onNext} disabled={!formData.agreementAccepted}>
            Complete Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step4;
