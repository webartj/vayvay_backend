"use client";

import React from "react";
import styles from "../../styles/Textarea.module.css";

const Textarea = React.forwardRef(
  ({ className = "", invalid = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`${styles.textarea} ${
          invalid ? styles.invalid : ""
        } ${className}`}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;