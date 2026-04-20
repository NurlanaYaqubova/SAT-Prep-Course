import styles from "./result-card.module.scss";
import type { FC } from "react";

interface ResultCardProps {
  sn: string;
  ws: string;
  sdor: string;
  irp: string;
  isActive: boolean;
}

const ResultCard: FC<ResultCardProps> = ({ sn, ws, sdor, irp ,isActive }) => {
  return (
    <div className={`${styles.card} ${isActive ? styles.active : ""}`}>
      <div className={styles.card_image}>
        <img src={irp} alt="card-image" />
      </div>
      <div className={styles.card_content}>
        <h4 className={styles.card_content_name}>{sn}</h4>
        <p className={styles.card_content_service}>{ws}</p>
        <p className={styles.card_content_description}>{sdor}</p>
      </div>
    </div>
  );
};

export default ResultCard;
