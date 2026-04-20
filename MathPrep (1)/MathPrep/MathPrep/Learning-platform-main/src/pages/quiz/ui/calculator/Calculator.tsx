import styles from "./calculator.module.scss";
import calcHeaderButton from "../../../../assets/quiz-images/Vector.png";
import { MdOutlineCancel } from "react-icons/md";
import KeyPad from "./keypad/KeyPad";
import Display from "./display/Display";
import DesmosGraph from "../DesmosGraph";
import { useEffect, useState } from "react";
import { evaluate, log } from "mathjs";
import { IoReturnDownBack } from "react-icons/io5";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";

type CalculatorProp = {
  activeCalc: boolean;
};

const Calculator = ({ activeCalc }: CalculatorProp) => {
  const [lines, setLines] = useState<string[]>([""]);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(0);
  const [results, setResults] = useState<string[]>([]);
  const [isAbsOpen, setIsAbsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showButtons, setShowButtons] = useState(true);

  const handleShowButtons = () => {
    setShowButtons((prev) => !prev);
  };

  console.log(showButtons);

  const onKeyPress = (key: string) => {
    setLines((prevLines) => {
      const updatedLines = [...prevLines];
      const currentLine = updatedLines[activeLineIndex] ?? "";

      if (key === "BACKSPACE") {
        const current = updatedLines[activeLineIndex];

        if (current.endsWith("sqrt(")) {
          updatedLines[activeLineIndex] = current.slice(0, -5); // удалить "sqrt("
        } else if (current.endsWith("pi")) {
          updatedLines[activeLineIndex] = current.slice(0, -2); // удалить "pi"
        } else if (current.endsWith("^2")) {
          updatedLines[activeLineIndex] = current.slice(0, -2); // удалить "^2"
        } else {
          updatedLines[activeLineIndex] = current.slice(0, -1); // обычный символ
        }
      } else if (key === "ENTER") {
        updatedLines.push("");
        setActiveLineIndex(updatedLines.length - 1);
      } else if (key === "π") {
        updatedLines[activeLineIndex] = currentLine + "pi";
      } else if (key === "|a|") {
        if (isAbsOpen) {
          updatedLines[activeLineIndex] = currentLine + ")";
          setIsAbsOpen(false);
        } else {
          updatedLines[activeLineIndex] = currentLine + "abs(";
          setIsAbsOpen(true);
        }
      } else if (key === "√") {
        updatedLines[activeLineIndex] = currentLine + "sqrt(";
      } else if (key === "a²") {
        if (currentLine.trim() === "") {
          updatedLines[activeLineIndex] = "2^2";
        } else {
          updatedLines[activeLineIndex] = currentLine + "^2";
        }
      } else if (key === "aᵇ") {
        const trimmed = currentLine.trim();
        // если строка пустая
        if (trimmed === "") {
          return prevLines;
        }
        // если последний символ уже "^", ничего не делаем
        else if (trimmed.endsWith("^")) {
          return prevLines; // ничего не меняем
        }
        // иначе вставляем с оборачиванием
        else {
          updatedLines[activeLineIndex] = currentLine + "^";
        }
      } else {
        // обычный ввод
        if (updatedLines[activeLineIndex] === undefined) return prevLines;
        updatedLines[activeLineIndex] += key;
      }

      return updatedLines;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        onKeyPress("ENTER");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const newResults = lines.map((line) => {
      const trimmed = line.trim();

      // не вычисляем, если строка пустая или нет хотя бы одного оператора
      if (
        trimmed === "" ||
        !/[+\-×÷*/^a-zA-Z]/.test(trimmed) ||
        (trimmed.includes("abs(") && !trimmed.includes(")"))
      ) {
        return "";
      }

      try {
        let expression = trimmed

          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-");

        // Автоматически закрываем скобки, если нужно
        const openParens = (expression.match(/\(/g) || []).length;
        const closeParens = (expression.match(/\)/g) || []).length;

        if (openParens > closeParens) {
          expression += ")".repeat(openParens - closeParens);
        }

        const result = evaluate(expression);
        if (typeof result === "number" && Math.abs(result) > 1e6) {
          // Используем экспоненциальную запись, форматируем красиво
          const formatted = result.toExponential(6); // например: "9.043034e+23"

          // Преобразуем в красивый вид: 9.043034 × 10^23
          const [base, exp] = formatted.split("e");
          const cleaned = `= ${base} × 10^${parseInt(exp)}`;

          return cleaned;
        }
        return "= " + result;
      } catch (error) {
        return "";
      }
    });

    setResults(newResults);
  }, [lines]);
  return (
    <section
      className={`${styles.calculator} ${
        activeCalc && styles.calculator__active
      }`}
    >
      <div className={styles.calculator_header}>
        <p>
          Calculator
          <button>
            <img src={calcHeaderButton} alt="" />
          </button>
        </p>
        <MdOutlineCancel className={styles.calculator_header_icon} />
      </div>
      <DesmosGraph
        onInteract={() => setHasInteracted(true)}
        disInteracted={() => setHasInteracted(false)}
      />
      <div className={styles.calculator_main}>
        {/* <Display
          setLines={setLines}
          lines={lines}
          activeIndex={activeLineIndex}
          setActiveIndex={setActiveLineIndex}
          results={results}
        /> */}
        {/* <KeyPad onKeyPress={onKeyPress} /> */}
      </div>
     
    </section>
  );
};

export default Calculator;
