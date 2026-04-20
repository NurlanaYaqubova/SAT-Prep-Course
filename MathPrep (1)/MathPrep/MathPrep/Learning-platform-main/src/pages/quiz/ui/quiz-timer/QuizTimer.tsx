import { useEffect, useRef, useState } from "react";
import styles from "./quiz_timer.module.scss";
import { Button } from "@mui/material";

const TOTAL_TIME = 60 * 60;

const QuizTimer = () => {
  const [hideTime, setHideTime] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const startTimeRef = useRef<number>(Date.now());
  const timerIdRef = useRef<number | null>(null);

  
  useEffect(() => {
    timerIdRef.current = setInterval(() => {
      const now = Date.now();
      const elapsedSeconds = Math.floor((now - startTimeRef.current) / 1000);
      const remaining = Math.max(TOTAL_TIME - elapsedSeconds, 0);
      setTimeLeft(remaining);

      if (remaining <= 0 && timerIdRef.current) {
        clearInterval(timerIdRef.current);
      }
    }, 1000);

    return () => {
      if (timerIdRef.current) clearInterval(timerIdRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };
  const handleHideTime = () => {
    setHideTime((prev) => !prev);
  };

  return (
    <div className={styles.timer} onClick={handleHideTime}>
      <span
        className={`${styles.clock} ${hideTime ? styles["active-clock"] : ""}`}
      >
        {formatTime(timeLeft)}
      </span>
      <Button
        className={`${styles.hide} ${hideTime ? styles["active-hide"] : ""}`}
      >
        {hideTime ? "Timer" : "Hide"}
      </Button>
    </div>
  );
};

export default QuizTimer;
