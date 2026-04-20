import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import styles from "./pie_chart_topics.module.scss";
import { motion } from "framer-motion";

const data = [
  { name: "Topic 1 ", value: 11 },
  { name: "Topic 2 ", value: 8 },
  { name: "Topic 3 ", value: 5 },
  { name: "Topic 4 ", value: 7 },
  { name: "Topic 5 ", value: 3 },
  { name: "Topic 6 ", value: 9 },
];

const topicProgress = [
  { correct: 6, total: 10 },
  { correct: 3, total: 10 },
  { correct: 7, total: 10 },
  { correct: 2, total: 10 },
  { correct: 5, total: 10 },
  { correct: 8, total: 10 },
];

const COLORS = [
  "rgba(20, 174, 92, 1)",
  "#FFB74D",
  "#90CAF9",
  "#E1BEE7",
  "#B39DDB",
  "rgba(0, 0, 0, 1)",
];

const PieChartTopics = () => {
  const total = data.reduce((acc, item) => acc + item.value, 0);
  const [hoverIndex, setHoverIndex] = useState<number>(-1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const getTransform = (index: number) => {
    // Если выбран — остаётся увеличенным
    if (selectedIndex === index) return "scale(1.1)";
    // Если ничего не выбрано и наведен — временно увеличиваем
    if (selectedIndex === null && hoverIndex === index) return "scale(1.1)";
    // Все остальные — обычный размер
    return "scale(1)";
  };

  return (
    <div className={styles.container}>
      <div className={styles.container__labels}>
        {data.map((entry, index) => (
          <span
            key={index}
            onClick={() =>
              setSelectedIndex(index === selectedIndex ? null : index)
            }
            className={`${styles.container__label} ${
              selectedIndex === index ? styles["container__label--active"] : ""
            }`}
          >
            {entry.name}: {((entry.value / total) * 100).toFixed(1)}%
          </span>
        ))}
      </div>

      <div className={styles.container__charts}>
        <motion.div
          layout
          className={styles.container__charts}
          transition={{ layout: { duration: 0.5, ease: "easeInOut" } }}
        >
          {/* Первый чарт */}
          <motion.div
            layout
            className={styles.container__firstChart}
            animate={{
              x: selectedIndex !== null ? -100 : 0,
              zIndex: 2,
            }}
            transition={{ duration: 0.5 }}
          >
            <ResponsiveContainer width={300} height={300}>
              <PieChart>
                <defs>
                  <filter
                    id="pie-shadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="-1"
                      stdDeviation="6"
                      floodColor="rgba(0, 0, 0, 0.4)"
                    />
                  </filter>
                </defs>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  isAnimationActive={true}
                  onClick={(_, index) => {
                    setSelectedIndex(index === selectedIndex ? null : index);
                    setHoverIndex(-1); // сброс наведения при клике
                  }}
                  onMouseEnter={(_, index) => {
                    if (selectedIndex === null) setHoverIndex(index);
                  }}
                  onMouseLeave={() => {
                    if (selectedIndex === null) setHoverIndex(-1);
                  }}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      style={{
                        transform: getTransform(index),
                        transformOrigin: "center",
                        transition: "transform 0.3s ease",
                      }}
                      filter={
                        selectedIndex === index ||
                        (selectedIndex === null && hoverIndex === index)
                          ? "url(#pie-shadow)"
                          : undefined
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(_, __, props) => {
                    const { payload } = props;
                    return [`${payload?.name}`, ""];
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Второй чарт — Correct/Incorrect */}
          <motion.div
            layout
            className={styles.container__secondChart}
            initial={{ opacity: 0, x: 0 }}
            animate={{
              opacity: selectedIndex !== null ? 1 : 0,
              x: selectedIndex !== null ? 100 : 0,
              pointerEvents: selectedIndex !== null ? "auto" : "none",
              zIndex: selectedIndex !== null ? 1 : 0,
            }}
            transition={{
              opacity: { duration: 0.4 },
              x: { duration: 0.4 },
              layout: { duration: 0.5 },
            }}
          >
            <ResponsiveContainer width={200} height={200}>
              <PieChart>
                <Pie
                  data={
                    selectedIndex !== null
                      ? [
                          {
                            name: "Correct",
                            value: topicProgress[selectedIndex].correct,
                          },
                          {
                            name: "Incorrect",
                            value:
                              topicProgress[selectedIndex].total -
                              topicProgress[selectedIndex].correct,
                          },
                        ]
                      : [{ name: "Empty", value: 1 }]
                  }
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  isAnimationActive={true}
                >
                  {selectedIndex !== null ? (
                    <>
                      <Cell fill="rgba(20, 174, 92, 1)" />
                      <Cell fill="red" />
                    </>
                  ) : (
                    <Cell fill="#ffffff" />
                  )}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PieChartTopics;
