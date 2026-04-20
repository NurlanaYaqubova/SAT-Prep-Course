import React from "react";
import styles from "./header.module.scss";
import Button from "@mui/material/Button";
import Logo from "../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { useScrollToSection } from "../../../hooks/useScrollToSection";
import { NavLink, Link } from "react-router";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";
import type { RootState } from "../../../redux/store";

const Header = () => {
  const { scrollTo } = useScrollToSection();
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const cartLength = cartItems.length;
  return (
    <header className={styles.header}>
      <div className={styles.header_container}>
        <NavLink to="/">
          <div className={styles.header_container_logo}>
            <img src={Logo} alt="logo image" /> MathPrep
          </div>
        </NavLink>
        <nav className={styles.header_container_nav}>
          <a onClick={() => scrollTo("results")}>Our Results</a>
          <a onClick={() => scrollTo("service")}>Our Service</a>
          <a onClick={() => scrollTo("teachers")}>Our Teachers</a>

          <NavLink to="/about">About Us</NavLink>
        </nav>
        <div className={styles.header_container_buttons}>
          <Link to={"/cart"}>
            <div className={styles["cart-box"]}>
              <MdOutlineShoppingCart className={styles["cart-box_icon"]} />
              <p className={styles["cart-box_count"]}>{cartLength}</p>
            </div>
          </Link>
          <Link to={"/signin"}>
            <Button
              variant="contained"
              sx={{
                color: "#1C3554",
                backgroundColor: "white",
                width: "5.93rem",
                height: "3rem",
                borderRadius: "0.5rem",
                fontWeight: 600,
                fontFamily: "Montserrat, sans-serif",
                textTransform: "none",
                border: " 1px solid #1C3554",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              Login
            </Button>
          </Link>
          <Link to={"/signup"}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#F72585",
                height: "3rem",
                borderRadius: "0.5rem",
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              Join for free
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
