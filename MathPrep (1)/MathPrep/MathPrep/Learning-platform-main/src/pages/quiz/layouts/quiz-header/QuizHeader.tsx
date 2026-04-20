import React, { useState } from "react";
import styles from "./quiz_header.module.scss";
import { Button } from "@mui/material";
import { IoCalculatorOutline } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import QuizTimer from "../../ui/quiz-timer/QuizTimer";
import Calculator from "../../ui/calculator/Calculator";
import { useTestSubmit } from "../../../../context/TestSubmitContext";
import { useNavigate } from "react-router-dom";
import { useQuizLockdown } from "../../../../context/QuizLockDownContext";
interface Props {
  setIsInstructionsOpen: (value: boolean) => void;
  setIsReferencesOpen: (value: boolean) => void;
}
const QuizHeader: React.FC<Props> = ({
  setIsInstructionsOpen,
  setIsReferencesOpen,
}) => {
  const [activeCalc, setActiveCalc] = useState<boolean>(true);
const {endQuiz}=useQuizLockdown()
  const { setIsSubmitted } = useTestSubmit();
  const navigate = useNavigate();
  const handleActiveCalc = () => {
    setActiveCalc((prev) => !prev);
  };

  const handleSubmit = () => {
    // 👉 Устанавливаем сабмит в глобальный контекст
    setIsSubmitted(true);

    // 👉 Переход на /user-dashboard
    navigate("/user-dashboard");
  };

  return (
    <header className={styles.header}>
      <div className={styles.header_top}>
        <div className={styles.header_top_left}>
          <p>Section 2</p>
          <span>|</span>
          <p> Module 2</p>
          <span>|</span>
          <p> Math</p>
        </div>
        <div className={styles.header_top_right}>
          <p>This is a Practice Test</p>
        </div>
      </div>
      <div className={styles.header_bottom}>
        <div className={styles.header_bottom_left}>
          <Button
            sx={{
              border: "1px solid rgba(0, 0, 0, 0.87)",
              color: "rgba(0, 0, 0, 0.87)",
              backgroundColor: "rgba(245, 230, 254, 1)",
              fontSize: "0.85rem",
              fontWeight: "700",
              lineHeight: "18px",
              fontFamily: "Montserrat",
              textTransform: "none",
              padding: "0.75rem 0.5rem",
            }}
            className={styles.calculator}
            onClick={handleActiveCalc}
          >
            Calculator
            <IoCalculatorOutline className={styles.calculator_icon} />
          </Button>
          <Button
            sx={{
              border: "1px solid rgba(0, 0, 0, 0.87)",
              color: "rgba(0, 0, 0, 0.87)",
              backgroundColor: "rgba(245, 230, 254, 1)",
              fontSize: "0.85rem",
              fontWeight: "700",
              lineHeight: "18px",
              fontFamily: "Montserrat",
              textTransform: "none",
              padding: "0.75rem 0.5rem",
            }}
            onClick={() => setIsInstructionsOpen(true)}
            className={styles.calculator}
          >
            Instructions
            <IoIosArrowDown className={styles.calculator_icon} />
          </Button>
          <Button
            sx={{
              border: "1px solid rgba(0, 0, 0, 0.87)",
              color: "rgba(0, 0, 0, 0.87)",
              backgroundColor: "rgba(245, 230, 254, 1)",
              fontSize: "0.85rem",
              fontWeight: "700",
              lineHeight: "18px",
              fontFamily: "Montserrat",
              textTransform: "none",
              padding: "0.75rem 0.5rem",
            }}
            className={styles.calculator}
            onClick={() => setIsReferencesOpen(true)}
          >
            References
            <IoIosArrowDown className={styles.calculator_icon} />
          </Button>
        </div>
        <QuizTimer />
        <div className={styles.header_bottom_right}>
          <Button className={styles.submit} onClick={()=>{handleSubmit();
          endQuiz()
          }}>
            Submit
          </Button>
        </div>
      </div>
      <Calculator activeCalc={activeCalc} />
    </header>
  );
};

export default QuizHeader;
