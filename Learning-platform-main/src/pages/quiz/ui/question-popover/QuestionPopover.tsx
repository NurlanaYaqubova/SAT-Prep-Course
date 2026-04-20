import React, { useState } from "react";
import { Popper, Paper } from "@mui/material";
import styles from "./question-popover.module.scss";
import { IoIosArrowUp } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { LuSquareDashed } from "react-icons/lu";
import { FaBookmark } from "react-icons/fa6";

const TOTAL_QUESTIONS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30,
];

const QuestionPopover = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [markedForReview, setMarkedFOrReview] = useState<number[]>([2, 5]);
  const [unanswered, setUnanswered] = useState<number[]>([4, 6, 10]);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [legendStates, setLegendStates] = useState({
    current: false,
    review: false,
    unanswered: false,
  });
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);

  const toggleLegend = (type: "current" | "review" | "unanswered") => {
    setLegendStates((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  return (
    <div className={styles.popover_wrapper}>
      <button onClick={handleClick} className={styles.popover_toggle}>
        Question 1 of 22 <IoIosArrowUp className={styles.icon} />
      </button>

      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="top"
        className={styles.popover_container}
      >
        <div className={styles.popover_box}>
          <div className={styles.popover_arrow} />
          <Paper className={styles.popover_content} elevation={0}>
            <div className={styles.header}>
              <div className={styles.header__top}>
                <p>Section 2</p>
                <span>|</span>
                <p> Module 2</p>
                <span>|</span>
                <p> Math questions</p>
              </div>
              <div className={styles.header__bottom}>
                <p onClick={() => toggleLegend("current")}>
                  <IoLocationOutline className={styles.icon__location} />
                  Current
                </p>
                <p onClick={() => toggleLegend("unanswered")}>
                  <LuSquareDashed className={styles.icon__dashed} />
                  Unanswered
                </p>
                <p onClick={() => toggleLegend("review")}>
                  <FaBookmark className={styles.icon__flag} />
                  For review
                </p>
              </div>
            </div>
            <div className={styles.questions__grid}>
              {TOTAL_QUESTIONS.map((num) => {
                let statusClass = "";
                const isCurrent = num === currentQuestion;
                const isReview = markedForReview.includes(num);
                const isUnanswered = unanswered.includes(num);
                const showLocationIcon = legendStates.current && isCurrent;
                const showReviewIcon = legendStates.review && isReview;
                const showUnAnswered = legendStates.unanswered && isUnanswered;
                if (num === selectedQuestion) {
                  statusClass = styles.questions__grid_item__selected;
                }
                if (showUnAnswered) {
                  statusClass = styles.questions__grid_item__unanswered;
                }

                return (
                  <div
                    key={num}
                    onClick={() => setSelectedQuestion(num)}
                    className={`${styles.questions__grid_item} ${statusClass}`}
                  >
                    {showLocationIcon && (
                      <IoLocationOutline className={styles.icon} />
                    )}
                    {showReviewIcon && (
                      <FaBookmark className={styles.icon__flag} />
                    )}
                    <p> {num}</p>
                  </div>
                );
              })}
            </div>
            <div className={styles.question__page__btn}>
              <button> Go to review page</button>
            </div>
          </Paper>
        </div>
      </Popper>
    </div>
  );
};

export default QuestionPopover;
