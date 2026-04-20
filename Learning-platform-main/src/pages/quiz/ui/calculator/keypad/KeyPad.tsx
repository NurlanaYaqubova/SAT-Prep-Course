import React from "react";
import styles from "./key_pad.module.scss";
import { FaVolumeUp } from "react-icons/fa";
import { PiFunctionFill } from "react-icons/pi";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoReturnDownBack } from "react-icons/io5";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBackspace,
  FaCheck,
  FaLongArrowAltRight,
} from "react-icons/fa";
import { BsBoxArrowInLeft } from "react-icons/bs";

const leftKeys = [
  ["x", "y", "a²", "aᵇ"],
  ["(", ")", "<", ">"],
  ["|a|", ",", "≤", "≥"],
  ["ABC", "🔊", "√", "π"],
];

const centerKeys = [
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "×"],
  ["1", "2", "3", "−"],
  ["0", ".", "=", "+"],
];

type KeyPadProps = {
  onKeyPress: (key: string) => void;
};

const KeyPad = ({ onKeyPress }: KeyPadProps) => {
  return (
    <div className={styles.keypad}>
      <div className={styles.keypad_main}>
        <div className={styles.keypad_main_left}>
          {leftKeys.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.keypad_main_left_row}>
              {row.map((key, i) => (
                <button
                  key={i}
                  className={styles.keypad_main_left_key}
                  onClick={() => onKeyPress(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.keypad_main_center}>
          {centerKeys.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.keypad_main_center_row}>
              {row.map((key, i) => (
                <button
                  key={i}
                  className={styles.keypad_main_center_key}
                  onClick={() => onKeyPress(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.keypad__right}>
        <button className={styles.keypad__funcs}>funcs</button>
        <div className={styles.keypad__arrows}>
          <button>
            <FaArrowLeftLong />
          </button>
          <button>
            <FaArrowRightLong />
          </button>
        </div>
        <button
          className={styles.keypad__backspace}
          onClick={() => onKeyPress("BACKSPACE")}
        >
          <FaBackspace />
        </button>
        <button
          className={styles.keypad__enter}
          onClick={() => onKeyPress("ENTER")}
        >
          <IoReturnDownBack />
        </button>
      </div>
    </div>
  );
};

export default KeyPad;
