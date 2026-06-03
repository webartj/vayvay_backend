"use client";

import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import styles from "../../styles/Label.module.css";

const Label = React.forwardRef(
  ({ className = "", children, ...props }, ref) => {
    return (
      <LabelPrimitive.Root
        ref={ref}
        className={`${styles.label} ${className}`}
        {...props}
      >
        {children}
      </LabelPrimitive.Root>
    );
  }
);

Label.displayName = "Label";

export default Label;