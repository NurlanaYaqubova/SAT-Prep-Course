import React from "react";
import styles from "./switchIos.module.scss";

type SwitchProps = {
  handleToggleFilters: () => void;
  visible: boolean;
};

const SwitchOis: React.FC<SwitchProps> = ({ handleToggleFilters, visible }) => {
  return (
    <div>
      <label className={styles.switch}>
        <input
          type="checkbox"
          checked={visible}
          onChange={() => handleToggleFilters()}
        />
        <span className={styles.slider}></span>
      </label>
    </div>
  );
};

export default SwitchOis;
