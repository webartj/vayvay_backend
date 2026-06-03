import React from 'react';
import styles from '../../AnalticsCss/components.module.css';

const UserMetricCard = ({ title, value, subtext, icon: Icon, colorVariant }) => {
  // colorVariant can be 'blue', 'green', or 'purple'
  return (
    <div className={styles.userCard}>
      <div className={`${styles.iconWrapper} ${styles[colorVariant]}`}>
        <Icon size={24} />
      </div>
      <p className={styles.cardTitle}>{title}</p>
      <h2 className={styles.cardValue}>{value}</h2>
      <p className={styles.cardSubtext}>{subtext}</p>
    </div>
  );
};

export default UserMetricCard;