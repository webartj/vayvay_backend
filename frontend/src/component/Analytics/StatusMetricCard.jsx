import React from 'react';
import styles from '../../AnalticsCss/components.module.css';

const StatusMetricCard = ({ title, value, subtitle, variant }) => {
  return (
    <div className={`${styles.statusCard} ${styles[variant]}`}>
      <div className={styles.cardHeader}>
        <h4 className={styles.cardTitle}>{title}</h4>
        <div className={styles.decorativeCircle}></div>
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardValue}>{value}</p>
        <p className={styles.cardSubtitle}>{subtitle}</p>
      </div>
    </div>
  );
};

export default StatusMetricCard;