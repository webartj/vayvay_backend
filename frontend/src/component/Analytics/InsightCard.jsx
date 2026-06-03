import React from 'react';
import styles from '../../AnalticsCss/components.module.css';

const InsightCard = ({ label, title, value, variant }) => {
  return (
    <div className={`${styles.insightCard} ${styles[variant]}`}>
      <span className={styles.insightLabel}>{label}</span>
      <h3 className={styles.insightTitle}>{title}</h3>
      <div className={styles.insightValue}>{value}</div>
    </div>
  );
};

export default InsightCard;
