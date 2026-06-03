import { HelpCircle, Eye, EyeOff } from "lucide-react";
import styles from "../../styles/FormField.module.css";
import { useState } from "react";

const FormField = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  helper,
  tooltip,
  required,
  icon,
  errorMessage,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles.labelRow}>
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>

        {tooltip && (
          <div className={styles.tooltipIcon}>
            <HelpCircle size={14} />
            <div className={styles.tooltipBox}>{tooltip}</div>
          </div>
        )}
      </div>

      <div className={`${styles.inputWrapper} ${errorMessage ? styles.inputError : ""}`}>
        {icon && <div className={styles.icon}>{icon}</div>}

        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${styles.input} ${icon ? styles.inputWithIcon : ""
            } ${isPassword ? styles.passwordInput : ""}`}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={togglePasswordVisibility}
            tabIndex="-1"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}
      {helper && !errorMessage && <p className={styles.helper}>{helper}</p>}
    </div>
  );
};

export default FormField;