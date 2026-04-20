import React, { useState } from "react";
import styles from "./tests.module.scss";
import { IoIosArrowForward } from "react-icons/io";
import { BiLeftArrowCircle } from "react-icons/bi";
import { IoIosSearch } from "react-icons/io";
import { AiOutlineTrophy } from "react-icons/ai";
import { useNavigate } from "react-router";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useQuizLockdown } from "../../../../context/QuizLockDownContext";

const assessments = [
  {
    status: "success",
    name: "PSAT Adaptive English 04 - NMSQT",
    date: "25 Aug 2024 8:46 PM",
    solved: "61/100",
    score: "690/800",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "error",
    name: "D-SAT FL Module T05 (Math-Hard)",
    date: "27 Aug 2024 3:01 PM",
    solved: "78/100",
    score: "13/22",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "info",
    name: "Craft and Structure and Expression of Ideas Drill",
    date: "27 Aug 2024 11:56 AM",
    solved: "40/100",
    score: "17/23",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "success",
    name: "D-SAT Adaptive English 03",
    date: "27 Aug 2024 11:02 AM",
    solved: "96/100",
    score: "720/800",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "info",
    name: "Craft and Structure and Expression of Ideas Drill",
    date: "27 Aug 2024 11:56 AM",
    solved: "40/100",
    score: "17/23",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "success",
    name: "D-SAT Adaptive English 03",
    date: "27 Aug 2024 11:02 AM",
    solved: "96/100",
    score: "720/800",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "info",
    name: "Craft and Structure and Expression of Ideas Drill",
    date: "27 Aug 2024 11:56 AM",
    solved: "40/100",
    score: "17/23",
    topic: "SAT Lorem ipsum",
  },
  {
    status: "success",
    name: "D-SAT Adaptive English 03",
    date: "27 Aug 2024 11:02 AM",
    solved: "96/100",
    score: "720/800",
    topic: "SAT Lorem ipsum",
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "success":
      return <FaCheckCircle className={styles.success} />;
    case "error":
      return <FaTimesCircle className={styles.error} />;
    case "info":
      return <FaCheckCircle className={styles.info} />;
    default:
      return null;
  }
};

const Tests = () => {
  const navigate = useNavigate();
  const { startQuiz } = useQuizLockdown();
  const [pastTest, setPastTest] = useState(false);
  const [starting, setStarting] = useState(false);

  const handlePastActveTest = () => setPastTest((prev) => !prev);

  const handleStart = async () => {
    if (starting) return;
    // Xeberdarliq
    const ok = window.confirm(
      "Diqqət! Test zamanı brauzer vərəqini dəyişmək, tam ekran rejimindən çıxmaq və ya qadağan olunmuş klaviatura kombinasiyalarından istifadə etmək qadağandır. Bu qaydaların pozulması halında test dərhal dayandırılacaq və nəticələriniz etibarsız sayılacaq. Davam etmək istəyirsiniz?"
    );
    if (!ok) return;

    setStarting(true);
    // 1) fullscreen  yes.
    const el: any = document.documentElement;
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch (e) {
      //  fullscreen  no.
      console.warn("Fullscreen request rejected:", e);
    }

    // 2) глобальный флаг начала теста (включит LockdownMode на странице квиза)
    startQuiz();

    // 3) навигация на страницу квиза
    navigate("/user-dashboard/quiz", { replace: true });
    setStarting(false);
  };

  return (
    <section className={styles.tests}>
      <div className={styles.tests_head}>
        <div className={styles.paths}>
          <span>Home</span>
          <IoIosArrowForward className={styles.icon} />
          <span>Quiz</span>
          <IoIosArrowForward className={styles.icon} />
          <span>Start general quiz</span>
        </div>
        <div className={styles["back-to-quiz"]}>
          <BiLeftArrowCircle className={styles.icon} />
          <p>Back to Quiz</p>
        </div>
        <div
          className={styles.tests_head_timeswitcher}
          onClick={handlePastActveTest}
        >
          <p>Your Test</p>
          <button className={`${!pastTest ? styles.past : styles.active}`}>
            Active
          </button>
          <button className={`${pastTest ? styles.past : styles.active}`}>
            Past
          </button>
        </div>
      </div>

      {pastTest ? (
        <div className={styles.tests_cards}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_, index) => (
            <div key={index} className={styles.card}>
              <p className={styles.category}>
                <strong>Mathematics</strong> | Algebra
              </p>
              <h3 className={styles.title}>Linear Functions</h3>
              <p className={styles.description}>
                Delve into linear functions and their applications. Understand
                input-output relationships, interpret graphs, and discover how
                to model real-world scenarios.
              </p>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <AiOutlineTrophy className={styles.icon} />
                  <div>
                    <strong>0/0</strong>
                    <div className={styles.label}>Won/Played</div>
                  </div>
                </div>
                <div className={styles.stat}>
                  <AiOutlineTrophy className={styles.icon} />
                  <div>
                    <strong>2s</strong>
                    <div className={styles.label}>Time Trained</div>
                  </div>
                </div>
                <div className={styles.stat}>
                  <AiOutlineTrophy className={styles.icon} />
                  <div>
                    <strong>NOVICE</strong>
                    <div className={styles.label}>Mastery Level</div>
                  </div>
                </div>
              </div>

              <button
                className={styles.startButton}
                onClick={handleStart}
                disabled={starting}
              >
                {starting ? "Starting..." : "Start"}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.tests_past}>
          <h3>Recent assessments/practices</h3>
          <p>
            View a detailed list of assessment and practice activities,
            including scores, attempts, and completion status.
          </p>
          <div className={styles.tests_past_search}>
            <input type="text" placeholder="Search..." />
            <button>
              <IoIosSearch />
            </button>
          </div>

          <div className={styles.wrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ASSESSMENT NAME</th>
                  <th>DATE & TIME</th>
                  <th>QUESTIONS SOLVED</th>
                  <th>SCORE</th>
                  <th>Related Topic</th>
                </tr>
              </thead>
              <tbody>
                {assessments.map((item, index) => (
                  <tr key={index} className={styles.row}>
                    <td className={styles.td}>
                      <span className={styles.icon}>
                        {getStatusIcon(item.status)}
                      </span>
                      {item.name}
                    </td>
                    <td>{item.date}</td>
                    <td>{item.solved}</td>
                    <td>
                      <strong>{item.score.split("/")[0]}</strong>
                      {"/" + item.score.split("/")[1]}
                    </td>
                    <td className={styles.reviewCell}>
                      <span>{item.topic}</span>
                      <button className={styles.reviewBtn}>Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default Tests;
