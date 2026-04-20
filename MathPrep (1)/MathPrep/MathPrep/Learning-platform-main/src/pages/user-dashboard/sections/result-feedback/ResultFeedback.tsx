import React from "react";
import styles from "./result_feedback.module.scss";
import generatedimag from "../../../../assets/quiz-images/Background.png";
const ResultFeedback = () => {
  return (
    <section className={styles["result-feedback"]}>
      <div className={styles.container}>
        <div className={styles.container_head}>
          <h2>Feedback</h2> <img src={generatedimag} alt="asd" />
        </div>
        <div className={styles.container_content}>
          Hey Saul! 🌟 You've got some incredible strengths and areas to work
          on, and I'm here to guide you through it! Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Inventore quam possimus iste vel,
          laboriosam illum consequuntur adipisci, iusto impedit magnam quod
          laborum deserunt repudiandae, mollitia facilis optio nam nihil sequi
          culpa. Nesciunt, blanditiis sint quisquam aperiam sed quis suscipit
          repellendus unde rem nostrum recusandae atque omnis, quia, animi vel
          culpa aut magnam sequi expedita minus. Totam veniam voluptatibus,
          temporibus nulla explicabo ab sapiente quaerat animi iure eius,
          voluptatum porro eligendi non! Illo atque soluta dolorum, id, quia
          aspernatur voluptate saepe mollitia minus deleniti sunt totam nemo? At
          omnis magni dolorum harum nesciunt ipsa, et ut accusamus aliquam saepe
          incidunt quis.
        </div>
      </div>
    </section>
  );
};

export default ResultFeedback;
