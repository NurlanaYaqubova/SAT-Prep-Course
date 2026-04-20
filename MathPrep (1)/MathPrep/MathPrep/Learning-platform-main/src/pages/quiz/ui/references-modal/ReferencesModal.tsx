import React, { useEffect } from "react";
import styles from "./references-modal.module.scss";
import { IoClose } from "react-icons/io5";
import circles from "../../../../assets/quiz-images/Vector.png";
import referenceImage from "../../../../assets/quiz-images/Section Reference Information Image (1).png";
interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ReferencesModal: React.FC<Props> = ({ isOpen, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.header_left}>
            <p>References</p>
            <img src={circles} alt="Dots icon" />
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <IoClose />
          </button>
        </div>

        <div className={styles.content}>
          <img
            src={referenceImage} // замени путь на актуальный
            alt="Math References"
          />
        </div>
      </div>
    </div>
  );
};

export default ReferencesModal;
