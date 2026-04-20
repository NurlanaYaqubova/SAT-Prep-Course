import React from "react";
import styles from "./review-questions.module.scss";
import { ImCancelCircle } from "react-icons/im";
import { LuSquareDashed } from "react-icons/lu";
import { FaBookmark } from "react-icons/fa";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useTestSubmit } from "../../../../context/TestSubmitContext";
import { useNavigate } from "react-router";
interface Props {
  setIsReviewing: (value: boolean) => void;
}

const ReviewQuestions: React.FC<Props> = ({ setIsReviewing }) => {
  const { setIsSubmitted } = useTestSubmit();
  const navigate = useNavigate();
  const handleSubmit = () => {
    // 👉 Устанавливаем сабмит в глобальный контекст
    setIsSubmitted(true);

    // 👉 Переход на /user-dashboard
    navigate("/user-dashboard");
  };

  return (
    <section className={styles.review}>
      <h2>Review Questions</h2>
      <p>
        You can review your answers here. Click on a question number to view and
        edit your response.
      </p>

      <div className={styles.legend}>
        <span>
          <ImCancelCircle className={styles.wrong} />
          Wrong
        </span>
        <span>
          <LuSquareDashed className={styles.unanswered} />
          Unanswered
        </span>
        <span>
          <FaBookmark className={styles.forReview} />
          For Review
        </span>
        <span>
          <IoMdCheckmarkCircle className={styles.answered} />
          Answered
        </span>
      </div>

      <div className={styles.questions}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button key={num} className={styles.question}>
            {num === 4 || num == 8 ? (
              <FaBookmark className={styles.forReview} />
            ) : (
              <IoMdCheckmarkCircle className={styles.answered} />
            )}
          </button>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.back} onClick={() => setIsReviewing(false)}>
          Back To Test
        </button>
        <button className={styles.submit} onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </section>
  );
};

export default ReviewQuestions;
