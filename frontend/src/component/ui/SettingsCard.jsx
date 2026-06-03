import React from "react";
import styles from "../../styles/SettingsCard.module.css";

const SettingsCard = ({
  title,
  description,
  icon,
  children,
  action,
  className = "",
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      {(title || icon) && (
        <>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              {icon && <div className={styles.icon}>{icon}</div>}
              <div>
                {title && <h3 className={styles.title}>{title}</h3>}
                {description && (
                  <p className={styles.description}>{description}</p>
                )}
              </div>
            </div>
            {action && <div className={styles.action}>{action}</div>}
          </div>
          <div className={styles.divider}></div>
        </>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
};

export default SettingsCard;