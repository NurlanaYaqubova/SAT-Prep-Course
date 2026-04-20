import React from "react";
import styles from "./quiz_footer.module.scss";
import { Button } from "@mui/material";
import QuestionPopover from "../../ui/question-popover/QuestionPopover";

interface Props {
  setIsReviewing: (value: boolean) => void;
}

const QuizFooter: React.FC<Props> = ({ setIsReviewing }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_container}>
        <p>Mustafa Qasimov</p>

        <QuestionPopover />
        <div className={styles.footer_container_right}>
          <Button className={styles["footer-right-btn"]}>Back</Button>
          <Button
            className={styles["footer-right-btn"]}
            onClick={() => setIsReviewing(true)}
          >
            Review
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default QuizFooter;
