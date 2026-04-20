import React, { useState, useEffect } from "react";
import styles from "./quiz_main.module.scss";
import { IoBookmarkOutline } from "react-icons/io5";
import tableImage from "../../../../assets/quiz-images/Table.png";
import { useTestSubmit } from "../../../../context/TestSubmitContext";

const QuizMain = () => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerValue, setAnswerValue] = useState<string>("");

  const { isSubmitted } = useTestSubmit();
  const questionId = "question_1"; // можно сделать динамическим

  const correctAnswer = "0.07";

  // ✅ Обработчик выбора
  const handleAnswerSelect = (value: string, index: number) => {
    setSelectedAnswer(index);
    setAnswerValue(value);

    // Сохраняем в localStorage
    localStorage.setItem(`${questionId}_selectedAnswer`, index.toString());
    localStorage.setItem(`${questionId}_answerValue`, value);
  };

  // ✅ Восстановление при загрузке (если isSubmitted)
  useEffect(() => {
    if (isSubmitted) {
      const savedIndex = localStorage.getItem(`${questionId}_selectedAnswer`);
      const savedValue = localStorage.getItem(`${questionId}_answerValue`);

      if (savedIndex !== null && savedValue !== null) {
        setSelectedAnswer(Number(savedIndex));
        setAnswerValue(savedValue);
      }
    }
  }, [isSubmitted]);

  return (
    <section className={styles.main}>
      <div className={styles.main_container}>
        <div className={styles.main_container_header}>
          <div className={styles.main_container_header_question___number}>
            <span>1</span>
            <p>Question 1 of 20</p>
          </div>
          <button>
            <IoBookmarkOutline className={styles.icon} /> Mark for Review
          </button>
        </div>

        <div className={styles.main_container_text}>
          <p>
            Employees working for a customer service line at an electric company
            recorded all the calls last Monday and noted whether the caller
            asked for repairs and whether the caller asked about a bill. The
            results are summarized in the table below.
          </p>
        </div>

        <div className={styles.main_container_question__example}>
          <img src={tableImage} alt="question-illustration" />
        </div>

        <div className={styles.main_container_followup}>
          If a caller last Monday who asked about his or her bill is selected at
          random, which of the following is closest to the probability that the
          customer also asked for repairs?
        </div>

        <div className={styles.main_container_answers}>
          {["0.05", "0.07", "0.2", "0.27"].map((text, index) => {
            const isCorrect = text === correctAnswer;
            const isSelected = selectedAnswer === index;

            const isNoSelection = selectedAnswer === null;

            const showCorrect = isSubmitted && isCorrect;

            const showRed =
              isSubmitted &&
              selectedAnswer !== null &&
              answerValue !== correctAnswer &&
              isSelected;

            const showRedByEmptySelection =
              isSubmitted && isNoSelection && !isCorrect;

            return (
              <div
                key={index}
                className={`${styles.main_container_answers_item}
        ${showCorrect ? styles["correct"] : ""}
        ${showRed || showRedByEmptySelection ? styles["incorrect"] : ""}
        ${isSelected && !isSubmitted ? styles["selected"] : ""}
      `}
                onClick={() => {
                  if (!isSubmitted) handleAnswerSelect(text, index);
                }}
              >
                <div className={styles.circle}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span>{text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuizMain;
