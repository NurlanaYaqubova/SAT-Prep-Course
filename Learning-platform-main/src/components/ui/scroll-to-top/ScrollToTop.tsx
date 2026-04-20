import React, { useEffect, useState } from "react";
import { IoIosArrowUp } from "react-icons/io";
import styles from "./scroll-to-top.module.scss";
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={`${styles["scroll-to-top"]} ${
        visible ? styles["active"] : ""
      }`}
    >
      <IoIosArrowUp />
    </button>
  );
};

export default ScrollToTop;
