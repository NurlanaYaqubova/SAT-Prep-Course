import React, { createContext, useContext, useState } from "react";

interface QuizLockdownContextType {
  isQuizStarted: boolean;
  startQuiz: () => void;
  endQuiz: () => void;
}

const QuizLockdownContext = createContext<QuizLockdownContextType | undefined>(undefined);

export const QuizLockdownProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isQuizStarted, setIsQuizStarted] = useState(false);

  const startQuiz = () => {
    const el = document.documentElement;
    el.requestFullscreen?.().catch((err) => console.warn("Fullscreen error:", err));
    setIsQuizStarted(true);
  };

  const endQuiz = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch((err) => console.warn("Exit fullscreen error:", err));
    }
    setIsQuizStarted(false);
  };

  return (
    <QuizLockdownContext.Provider value={{ isQuizStarted, startQuiz, endQuiz }}>
      {children}
    </QuizLockdownContext.Provider>
  );
};

export const useQuizLockdown = () => {
  const ctx = useContext(QuizLockdownContext);
  if (!ctx) throw new Error("useQuizLockdown must be used inside QuizLockdownProvider");
  return ctx;
};