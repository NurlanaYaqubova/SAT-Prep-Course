import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import styles from "./pie_chart.module.scss";
type QuizPieChartProps = {
  correct: number;
  total: number;
  correctColor?: string;
  incorrectColor?: string;
  spacerColor?: string;
  width?: number;
  height?: number;
};

const QuizPieChart: React.FC<QuizPieChartProps> = ({
  correct,
  total,
  correctColor = "rgba(233, 148, 186, 1)",
  incorrectColor = "#000000",
  spacerColor = "#ffffff",
  width = "100%",
  height = 180,
}) => {
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const spacer = 1;
  const data = [
    { name: "Correct", value: percent },
    { name: "Spacer", value: spacer },
    { name: "Incorrect", value: 100 - percent - spacer },
  ];

  const COLORS = [correctColor, spacerColor, incorrectColor];

  return (
    <div className={styles["chart-box"]}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={80}
            outerRadius={150}
            dataKey="value"
            paddingAngle={0}
            stroke="none"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className={styles["chart-box_chart"]}>
        <h2>{percent}%</h2>
        <p>Overall score</p>
        <div className={styles.prompts}>
          <span className={styles.correct}>
            <span>• </span> Correct: {correct}
          </span>
          <span className={styles.total}>
            <span>•</span> Total Questions: {total}
          </span>
        </div>
      </div>
    </div>
  );
};

export default QuizPieChart;
