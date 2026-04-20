import React from "react";
import styles from "./decsription.module.scss";
const Description = () => {
  return (
    <section className={styles.description}>
      <div className={styles.description_container}>
        <div className={styles.description_container_head}>
          <h2 className={styles.title}>Description</h2>
        </div>
        <div className={styles.description_container_content}>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu
            in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a
            turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non
            id proin elit placerat. Lectus morbi amet et aliquam magna mauris.
            Proin pulvinar fringilla nunc, tristique urna, massa, tincidunt.
          </p>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu
            in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a
            turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non
            id proin elit placerat. Lectus morbi amet et aliquam magna mauris.
       
          </p>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu
            in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a
            turpis. Ante feugiat lectus massa, odio amet.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Description;
