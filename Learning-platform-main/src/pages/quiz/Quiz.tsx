import React, { useRef, useState } from "react";
import InstructionsModal from "./ui/instructions-modal/InstructionsModal";
import QuizHeader from "./layouts/quiz-header/QuizHeader";
import QuizMain from "./layouts/quiz-main/QuizMain";
import QuizFooter from "./layouts/quiz-footer/QuizFooter";
import ReferencesModal from "./ui/references-modal/ReferencesModal";
import ReviewQuestions from "./ui/review-questions/ReviewQuestions";
import LockdownMode, { type LockdownExitReason } from "../../LockDownMode";
import { useQuizLockdown } from "../../context/QuizLockDownContext";
import { useNavigate } from "react-router";

import { useTestSubmit } from "../../context/TestSubmitContext"; // <-- проверь путь

const Quiz = () => {
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  const [isReferencesOpen, setIsReferencesOpen] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);

  const { isQuizStarted, endQuiz } = useQuizLockdown();
  const { setIsSubmitted } = useTestSubmit(); // <-- твоя логика submit; подставь свой submit() если есть
  const navigate = useNavigate();

  const submittedRef = useRef(false);

  const reasonMessagesAz: Record<LockdownExitReason, string> = {
    "tab-change":
      "Qayda pozuntusu: brauzer vərəqi dəyişdirildi və ya səhifə qeyri-aktiv oldu (vərəqlər arası keçid, məsələn Ctrl+Tab və s.).",
    "fullscreen-exit": "Qayda pozuntusu: tam ekran rejimindən çıxıldı.",
    "key-violation":
      "Qayda pozuntusu: qadağan olunmuş klaviatura kombinasiyasından istifadə edildi.",
    copy: "Qayda pozuntusu: məzmunun kopyalanmasına cəhd edildi.",
    paste: "Qayda pozuntusu: xarici məzmunun yapışdırılmasına cəhd edildi.",
    "window-blur":
      "Qayda pozuntusu: pəncərə minimallaşdırıldı və ya diqqət itirildi.",
  };

  // если вкладка скрыта — алерт может не показаться; кладём в sessionStorage
  const notifyOrQueue = (reason: LockdownExitReason) => {
    const text =
      `${reasonMessagesAz[reason]}\n\n` +
      `Test dərhal dayandırıldı və nəticələriniz etibarsız sayılacaq. ` +
      `Zəhmət olmasa qaydalarla yenidən tanış olun.`;

    if (document.visibilityState === "visible") {
      alert(text);
    } else {
      sessionStorage.setItem("quizExitReason", reason);
      sessionStorage.setItem("quizExitMessage", text);
    }
  };

  // единая точка завершения при нарушении: SUBMIT -> END -> NAVIGATE
  const handleExit = async (reason: LockdownExitReason) => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    try {
      setIsSubmitted(true);
    } catch (e) {
      console.warn("Submit failed, proceeding to end:", e);
    }

    notifyOrQueue(reason);

    try {
      document.exitFullscreen?.();
    } catch {}
    endQuiz();
    navigate("/user-dashboard", { replace: true });
  };

  return (
    <section className="quiz">
      {isQuizStarted && (
        <LockdownMode active onExit={handleExit} endOnTabLeave={true} />
      )}

      {isInstructionsOpen && <div className="overlay-background" />}

      <QuizHeader
        setIsInstructionsOpen={setIsInstructionsOpen}
        setIsReferencesOpen={setIsReferencesOpen}
      />

      {!isReviewing ? (
        <QuizMain />
      ) : (
        <ReviewQuestions setIsReviewing={setIsReviewing} />
      )}

      <QuizFooter setIsReviewing={setIsReviewing} />

      <InstructionsModal
        isOpen={isInstructionsOpen}
        onClose={() => setIsInstructionsOpen(false)}
      />
      <ReferencesModal
        isOpen={isReferencesOpen}
        onClose={() => setIsReferencesOpen(false)}
      />
    </section>
  );
};

export default Quiz;
