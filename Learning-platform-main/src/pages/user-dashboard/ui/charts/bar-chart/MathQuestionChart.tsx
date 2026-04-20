import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { MdCheckCircle, MdCancel } from "react-icons/md"; // ✅ ❌

const questionData = [
  { question: "Q1", studentTime: 77, peersTime: 30, isCorrect: false },
  { question: "Q2", studentTime: 84, peersTime: 40, isCorrect: true },
  { question: "Q3", studentTime: 3, peersTime: 60, isCorrect: true },
  { question: "Q4", studentTime: 3, peersTime: 70, isCorrect: false },
  { question: "Q5", studentTime: 3, peersTime: 60, isCorrect: false },
  { question: "Q6", studentTime: 4, peersTime: 50, isCorrect: false },
  { question: "Q7", studentTime: 3, peersTime: 60, isCorrect: false },
  { question: "Q8", studentTime: 23, peersTime: 20, isCorrect: false },
  { question: "Q9", studentTime: 151, peersTime: 60, isCorrect: true },
];

const MathQuestionChart: React.FC = () => {
  return (
    <div style={{ width: "100%", margin: "0 auto" }}>
      {/* Чарт */}
      <div style={{ height: 320 }}>
        <ResponsiveContainer>
          <BarChart
            data={questionData}
            margin={{ top: 40, right: 30, left: 20, bottom: 30 }}
          >
            <XAxis dataKey="question" />
            <YAxis />
            <Tooltip formatter={(val: number) => `${val}s`} />

            <Bar dataKey="studentTime" radius={[4, 4, 0, 0]} barSize={14}>
              {questionData.map((entry, index) => {
                const isSlow = entry.studentTime > entry.peersTime;
                const color = isSlow ? "#ef5350" : "#6a1b9a";
                return <Cell key={`cell-${index}`} fill={color} />;
              })}
            </Bar>

            <Bar
              dataKey="peersTime"
              fill="#bdbdbd"
              radius={[4, 4, 0, 0]}
              barSize={14}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔻 Иконки под чартом */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "0 24px",
          marginTop: "-10px",
          width: "95%",
        }}
      >
        {questionData.map((entry, index) => (
          <div key={index} style={{ textAlign: "end", flex: 1 }}>
            {entry.isCorrect ? (
              <MdCheckCircle color="green" size={20} />
            ) : (
              <MdCancel color="red" size={20} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MathQuestionChart;
