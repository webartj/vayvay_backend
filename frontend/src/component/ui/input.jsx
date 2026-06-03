import React from "react";
import styles from "../../styles/Input.module.css";

const Input = ({ className = "", error = false, type = "text", ...props }) => {
  return (
    <input
      type={type}
      className={`${styles.input} ${error ? styles.error : ""} ${className}`}
      {...props}
    />
  );
};

export default Input;