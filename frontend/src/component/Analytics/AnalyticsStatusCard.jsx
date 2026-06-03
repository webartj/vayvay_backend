import React from 'react';
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import styles from '../../AnalticsCss/components.module.css';

// Custom styled tooltip for status card descriptions
const StatusTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#fff",
    color: "#1f1f1f",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
    fontSize: "13px",
    borderRadius: "8px",
    padding: "12px 14px",
    maxWidth: 300,
    lineHeight: "1.5",
    pointerEvents: "none",
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#fff",
  },
}));

const AnalyticsStatusCard = ({ title, value, subtitle, variant, icon: Icon, description }) => {
    return (
        <div className={`${styles.highlightCard} ${styles[variant]}`}>
            <div className={styles.headerAnalyticsStatusCard}>
                <h4 className={styles.titleAnalyticsStatusCard}>{title}</h4>
                {Icon && (
                    <StatusTooltip
                        title={description}
                        arrow
                        placement="top"
                        disableFocusListener
                        disableTouchListener
                    >
                        <div className={styles.iconWrapper} style={{ cursor: 'pointer' }}>
                            <Icon size={18} />
                        </div>
                    </StatusTooltip>
                )}
            </div>
            <div className={styles.body}>
                <h2 className={styles.value}>{value}</h2>
                <p className={styles.subtitleHighlightsCard}>{subtitle}</p>
            </div>

        </div>
    );
};

export default AnalyticsStatusCard;