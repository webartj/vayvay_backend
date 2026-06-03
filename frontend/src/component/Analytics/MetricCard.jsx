// import React from 'react';
// import { TrendingUp, TrendingDown } from 'lucide-react';
// import styles from "../../AnalticsCss/components.module.css";

// const MetricCard = ({ title, value, change, icon: Icon, iconBg }) => {
//     // check if change value is negative
//     const isNegative = typeof change === 'string' && change.trim().startsWith('-');

//     return (
//         <div className={styles.metricCard}>
//             <div className={styles.metricCardHeader}>
//                 <span className={styles.metricCardTitle}>{title}</span>
//                 <div
//                     className={styles.metricCardIcon}
//                     style={{ backgroundColor: iconBg }}
//                 >
//                     <Icon style={{ color: iconBg ? 'white' : undefined }} />
//                 </div>
//             </div>

//             <div className={styles.metricCardValue}>{value}</div>

//             <div
//                 className={`${styles.metricCardChange} ${
//                     isNegative ? styles.trandingRed : styles.trandingGreen
//                 }`}
//             >
//                 {isNegative ? <TrendingDown /> : <TrendingUp />}
//                 <span>{change}</span>
//             </div>
//         </div>
//     );
// };

// export default MetricCard;


import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import styles from "../../AnalticsCss/components.module.css";

// Custom styled tooltip for metric descriptions
const MetricTooltip = styled(({ className, ...props }) => (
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

// Add 'description' to the destructured props
const MetricCard = ({ title, value, change, icon: Icon, iconBg, description }) => {
    const isNegative = typeof change === 'string' && change.trim().startsWith('-');

    return (
        <div className={styles.metricCard}>
            <div className={styles.metricCardHeader}>
                <span className={styles.metricCardTitle}>{title}</span>
                <MetricTooltip
                    title={description}
                    arrow
                    placement="top"
                    disableFocusListener
                    disableTouchListener
                >
                    <div
                        className={styles.metricCardIcon}
                        style={{ backgroundColor: iconBg, cursor: 'pointer' }}
                    >
                        <Icon style={{ color: iconBg ? 'white' : undefined }} />
                    </div>
                </MetricTooltip>
            </div>

            <div className={styles.metricCardValue}>{value}</div>

            <div
                className={`${styles.metricCardChange} ${
                    isNegative ? styles.trandingRed : styles.trandingGreen
                }`}
            >
                {isNegative ? <TrendingDown /> : <TrendingUp />}
                <span>{change}</span>
            </div>
        </div>
    );
};

export default MetricCard;