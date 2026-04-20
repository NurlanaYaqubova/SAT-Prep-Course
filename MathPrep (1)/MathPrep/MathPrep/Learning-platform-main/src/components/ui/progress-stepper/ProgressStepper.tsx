import "./progress-stepper.scss";
import { Stepper, Step, StepLabel, } from "@mui/material";
import CustomStepIcon from "./CustomStepIcon";
type StepType = {
  title: string;
};

const steps: StepType[] = [
  { title: "General Details" },
  { title: "Verification" },
  { title: "Password" },
  { title: "Card details" },
  { title: "Confirmation" },
];

type StepperProps = {
  currentStep: number;
};

const ProgressStepper: React.FC<StepperProps> = ({ currentStep }) => {
  return (
    <div className="stepper">
      <Stepper
        activeStep={currentStep}
        alternativeLabel
        sx={{
          m: "2rem auto",
        
          width: "100%",
          height: "3rem",
         
          userSelect: "none",
          "& .MuiStepConnector-line": {
            borderColor: "#c4c4c4",
            
          },
          "& .Mui-completed .MuiStepConnector-line": {
            borderColor: "#0050ff",
          },
          "& .Mui-active .MuiStepConnector-line": {
            borderColor: "#0050ff",
          },
        }}
      >
        {steps.map((label, index) => (
          <Step key={index} className="step">
            <StepLabel
              className="steplabel"
              StepIconComponent={CustomStepIcon}
              sx={{
                "& .MuiStepLabel-label": {
                  fontSize: "0.7rem",
                  letterSpacing: "0.07rem",
                  color: "rgba(111, 111, 111, 1)",
                  userSelect: "none",
                },
              }}
            >
              {label.title}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </div>
  );
};

export default ProgressStepper;
