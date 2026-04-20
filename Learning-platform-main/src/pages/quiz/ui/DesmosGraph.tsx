import React, { useEffect, useRef } from "react";
import Desmos from "desmos";
type Props = {
  onInteract?: () => void;
  disInteracted?: () => void;
};
const DesmosGraph = ({ onInteract, disInteracted }: Props) => {
  const calculatorRef = useRef<HTMLDivElement | null>(null);
  const desmosInstance = useRef<any>(null);
  useEffect(() => {
    if (!calculatorRef.current) return;

    const calculator = Desmos.GraphingCalculator(calculatorRef.current, {
      expressions: true,
      keypad: true, // ✅ отображать клавиатуру
      settingsMenu: true,
      expressionsTopbar: true,

      colors: ["#ff00ff", "#00ffff", "#ffaa00"], // 🎨 твоя палитра
      clearIntoDegreeMode: true, // 📐 остаёмся в degree mode после очистки
      autosize: true,
    });

    // Установка пустого выражения и фокусировка
    calculator.setExpression({
      id: "graph1",

      color: "#6042A6",
    });
    setTimeout(() => {
      calculator.focusFirstExpression(); // ⏱️ чуть позже — гарантированно сработает
    }, 50);

    return () => calculator.destroy();
  }, []);

  return (
    <div
      ref={calculatorRef}
      onClick={onInteract}
      onBlur={disInteracted}
      style={{ width: "100%", height: "700px" }}
    />
  );
};

export default DesmosGraph;
