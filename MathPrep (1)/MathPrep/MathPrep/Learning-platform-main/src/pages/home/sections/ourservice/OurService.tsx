import React from "react";
import styles from "./ourservice.module.scss";
import ServiceCard from "../../../../components/ui/service-card/ServiceCard";
import { Link } from "react-router";

const mockServices = [
  {
    id: 1,
    title: "English for SAT",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "English for SAT",
  },
  {
    id: 2,
    title: "Math introduction",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "Math",
  },
  {
    id: 3,
    title: "Math for SAT",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "Math for SAT",
  },
];
const OurService = () => {
  return (
    <section className={styles["our-service"]}>
      <div className={styles["our-service_container"]}>
        <div className={styles["our-service_container_head"]}>
          <h2 className={styles.title}>Our Service</h2>
          <Link to="/courses">
            <button className={styles["btn"]}> View all course</button>
          </Link>
        </div>
        <div className={styles["our-service_container_cards"]}>
          {mockServices.map((item, idx) => (
            <ServiceCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurService;
