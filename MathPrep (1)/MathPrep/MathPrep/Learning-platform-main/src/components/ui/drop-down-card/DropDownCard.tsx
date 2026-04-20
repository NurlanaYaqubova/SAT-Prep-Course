import React, { useState } from "react";
import styles from "./drop-down-card.module.scss";
import { Radio } from "@mui/material";
import { green } from "@mui/material/colors";
import visaImage from "../../../assets/paymentImages/Visa.png";
import masterImage from "../../../assets/paymentImages/Mastercard.png";
const DropDownCard = () => {
  const [selected, setSelected] = useState<boolean>(false);
  const handleChange = () => {
    setSelected((prev) => !prev);
  };
  console.log(selected);

  return (
    <div className={styles.card} onClick={handleChange}>
      <Radio
        checked={selected}
        value="a"
        sx={{
          "&.Mui-checked": {
            color: green[600],
          },
        }}
      />
      <div className={styles.card_info}>
        <span className={styles.card_info_name}>Saul Berenson</span>
        <span className={styles.card_info_numbers}>4127 22** **** 7576</span>
        <span className={styles.card_info_date}>2/2026</span>
        <img src={visaImage} alt="visaIMage" />
      </div>
    </div>
  );
};

export default DropDownCard;
