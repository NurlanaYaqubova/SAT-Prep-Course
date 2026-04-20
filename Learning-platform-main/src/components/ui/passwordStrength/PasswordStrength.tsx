import React from "react";
import "./password_strength.scss";

type Props = {
  strength: number; // от 0 до 5
};

const PasswordStrength: React.FC<Props> = ({ strength }) => {
  const bars = Array(5).fill(0);

  return (
    <div className="password-strength">
      {bars.map((_, index) => (
        <div
          key={index}
          className={`bar ${index < strength ? getColor(strength) : ""}`}
        />
      ))}
    </div>
  );
};

const getColor = (strength: number) => {
  if (strength <= 2) return "weak"; // красный
  if (strength === 3) return "medium"; // оранжевый
  return "strong"; // зелёный
};

export default PasswordStrength;