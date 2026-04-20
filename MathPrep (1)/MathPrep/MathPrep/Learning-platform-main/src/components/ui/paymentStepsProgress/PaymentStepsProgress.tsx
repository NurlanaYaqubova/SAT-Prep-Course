import React from "react";
import { Stepper, Step, StepLabel } from "@mui/material";
import CustomStepIcon from "../progress-stepper/CustomStepIcon";
type Props = {
  step: number;
  steps: string[];
};
const PaymentStepsProgress: React.FC<Props> = ({ step, steps }) => {
  return (
    <Stepper
      activeStep={step}
      alternativeLabel
      sx={{
        width: "100%",

        height: "5rem",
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
      {steps.map((label) => (
        <Step key={label}>
          <StepLabel StepIconComponent={CustomStepIcon}>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
};

export default PaymentStepsProgress;
