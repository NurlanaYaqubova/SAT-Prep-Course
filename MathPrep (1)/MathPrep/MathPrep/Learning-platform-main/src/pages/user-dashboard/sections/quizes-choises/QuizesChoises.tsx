import styles from "./quizes_choises.module.scss";
import { FiDownload } from "react-icons/fi";
import { Navigate } from "react-router";
type QuizesChoisesProps = {
  setIsTestActive: (value: boolean) => void;
};

const QuizesChoises = ({ setIsTestActive }: QuizesChoisesProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.container_content}>
        <div className={styles.start}>
          <span className={styles.start_icon}>
            <FiDownload />
          </span>
          <h3> Start general quiz</h3>
          <button onClick={() => setIsTestActive(true)}>Start</button>
        </div>
        <div className={styles.generate}>
          <span className={styles.generate_icon}>
            <FiDownload />
          </span>
          <h3>Generatre own quiz</h3>
          <button>Start</button>
        </div>
      </div>
    </div>
  );
};

export default QuizesChoises;
