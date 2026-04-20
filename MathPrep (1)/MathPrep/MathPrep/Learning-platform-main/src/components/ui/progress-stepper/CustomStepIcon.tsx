import type { StepIconProps } from "@mui/material";
import { IoMdCheckmark } from "react-icons/io";
import "./custom-step-icon.scss";

const CustomStepIcon: React.FC<StepIconProps> = ({
  active,
  completed,
  icon,
}) => {
  const stepNumber = Number(icon); // "1" -> 1, "5" -> 5
  const isLastStep = stepNumber === 5 && active;



  return (
    <div
      className={`step-icon ${active ? "active" : ""} ${
        completed ? "completed" : ""
      } ${isLastStep ? "last-completed" : ""}`}
    >
      {isLastStep ? (
        <IoMdCheckmark className="step-icon__check" />
      ) : completed ? (
        <IoMdCheckmark className="step-icon__check" />
      ) : active ? (
        <span className="step-icon__dot" />
      ) : null}
    </div>
  );
};

export default CustomStepIcon;
