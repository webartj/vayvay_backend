import React from "react";
import styles from "../../styles/Button.module.css";

const Button = ({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}) => {
  const variantClass = styles[variant] || styles.default;
  const sizeClass =
    size === "default"
      ? styles.defaultSize
      : styles[size] || styles.defaultSize;

  return (
    <button
      className={`${styles.button} ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;