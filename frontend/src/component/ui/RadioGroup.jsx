"use client";

import React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import styles from "../../styles/RadioGroup.module.css";

const RadioGroup = React.forwardRef(
  ({ className = "", ...props }, ref) => {
    return (
      <RadioGroupPrimitive.Root
        ref={ref}
        className={`${styles.radioGroup} ${className}`}
        {...props}
      />
    );
  }
);

RadioGroup.displayName = "RadioGroup";

const RadioGroupItem = React.forwardRef(
  ({ className = "", ...props }, ref) => {
    return (
      <RadioGroupPrimitive.Item
        ref={ref}
        className={`${styles.radioItem} ${className}`}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className={styles.indicator}>
          <span className={styles.innerCircle}></span>
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
    );
  }
);

RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };