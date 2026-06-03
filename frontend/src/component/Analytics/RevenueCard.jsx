import React from 'react';
import styles from "../../AnalticsCss/components.module.css"
import InfoTooltip from '../../extra/InfoTooltip';

const RevenueCard = ({ type, title, subtitle, value, percentage, note, icon: Icon, description }) => {
  return (
    <div className={styles.revenueCard}>
      <div className={styles.revenueCardHeader}>
        <div className={styles.revenueCardHeaderText}>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <InfoTooltip
          title={title}
          content={description}
        />
        {/* <div className={styles.revenueCardIcon}>
          <Icon />
        </div> */}
      </div>
      <div className={styles.revenueCardValue}>{value}</div>
      <div className={styles.revenueCardPercentage}>{percentage}</div>
      <div className={styles.noteDivider} />
      <div className={styles.revenueCardNote}>
        <span>{note.text}</span>

      </div>
    </div>
  );
};

export default RevenueCard;
