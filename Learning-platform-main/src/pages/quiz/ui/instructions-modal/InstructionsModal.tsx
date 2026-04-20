import React, { useEffect } from "react";
import styles from "./instructions-modal.module.scss";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}


const InstructionsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // запретить прокрутку
    } else {
      document.body.style.overflow = "";
    }
  
    return () => {
      document.body.style.overflow = ""; // на всякий случай, при размонтировании
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3>
          The question in this section addresses a number of important math
          skills
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi beatae
          temporibus molestiae explicabo, nobis nostrum consequatur laborum
          modi, aspernatur cumque eligendi, eveniet at deleniti asperiores
          minus! Quas blanditiis ex est.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi beatae
          temporibus molestiae explicabo, nobis nostrum consequatur laborum
          modi, aspernatur cumque eligendi, eveniet at deleniti asperiores
          minus! Quas blanditiis ex est.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi beatae
          temporibus molestiae explicabo, nobis nostrum consequatur laborum
          modi, aspernatur cumque eligendi, eveniet at deleniti asperiores
          minus! Quas blanditiis ex est.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi beatae
          temporibus molestiae explicabo, nobis nostrum consequatur laborum
          modi, aspernatur cumque eligendi, eveniet at deleniti asperiores
          minus! Quas blanditiis ex est.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi beatae
          temporibus molestiae explicabo, nobis nostrum consequatur laborum
          modi, aspernatur cumque eligendi, eveniet at deleniti asperiores
          minus! Quas blanditiis ex est.
          
        </p>
        <button className={styles.closeBtn} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default InstructionsModal;
