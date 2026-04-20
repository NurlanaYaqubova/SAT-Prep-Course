import React from "react";
import { Link } from "react-router";
import styles from "./not-found.module.scss";
const NotFound = () => {
  return (
    <div className={styles.nofound}>
      <h2>404- page not found</h2>
      <p>Oops! The page you’re looking for doesn’t exist.</p>
      <Link to="/"> Back to Home</Link>
    </div>
  );
};

export default NotFound;
