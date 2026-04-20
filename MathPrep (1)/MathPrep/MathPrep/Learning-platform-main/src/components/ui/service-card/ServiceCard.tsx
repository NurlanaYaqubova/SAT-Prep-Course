import React from "react";
import styles from "./service-card.module.scss";
import type { FC } from "react";
import OurServicePNG from "../../../assets/home-page-imgs/Rectangle 1618.png";
import { Button } from "@mui/material";
import { Link } from "react-router";
interface ServiceCardProps {
  id: number;
  title: string;
  duration: string;
  days: string;
  time: string;
  price: string;
  label: string;
}
const ServiceCard: FC<ServiceCardProps> = ({
  id,
  title,
  duration,
  days,
  time,
  price,
  label,
}) => {
  return (
    <div className={styles.service_card}>
      <div className={styles.service_card_header}>
        <span className={styles.service_card_header_label}>{label}</span>
        <img
          src={OurServicePNG}
          alt={title}
          className={styles.service_card_header_img}
        />
      </div>
      <div className={styles.service_card_body}>
        <h3 className={styles.service_card_body_title}>{title}</h3>
        <p>
          Müddət: <span className={styles["text-duration"]}>{duration}</span>
        </p>
        <p>
          Həftənin günləri: <span className={styles["text-days"]}>{days}</span>
        </p>
        <p>
          Dərs saatı: <span className={styles["text-time"]}>{time}</span>
        </p>
      </div>
      <div className={styles.service_card_footer}>
        <p className={styles.service_card_footer_txt}>
          Aylıq qiymət: <b>{price}</b>
        </p>
        <Link to={`/courses/${id}`}>
          <Button
            sx={{
              fontFamily: "Montserrat",
              textTransform: "none",
              fontWeight: "500",
              fontSize: "1rem",
              lineHeight: "100%",
              borderRadius: "0.5rem",
              padding: "0.75rem 1.25rem",
              backgroundColor: "rgba(247, 37, 133, 1)",
              color: "white",
            }}
          >
            View
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
