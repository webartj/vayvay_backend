import React, { useState } from "react";
import styles from "../../AnalticsCss/FunnelChartCard.module.css";

const funnelData = [
  {
    label: "Total Views",
    value: "10.1M",
    percent: "100%",
    color: "#e83a57",
    points: "50,20 550,20 420,100 180,100"
  },
  {
    label: "Reached Paywall",
    value: "4.5M",
    percent: "45%",
    color: "#f06a7f",
    points: "180,100 420,100 330,170 270,170"
  },
  {
    label: "Paid Coin Unlock",
    value: "256K",
    percent: "5.7%",
    color: "#f7a1b0",
    points: "270,170 330,170 315,230 285,230"
  },
  {
    label: "VIP Conversion",
    value: "139K",
    percent: "3.1%",
    color: "#fde2e7",
    points: "295,230 305,230 300,280"
  }
];

const FunnelChartCard = () => {
  const [tooltip, setTooltip] = useState(null);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Conversion Funnel</h3>
        <p>Views to paid conversions</p>
      </div>

      <div className={styles.funnelWrapper}>
        <svg
          viewBox="0 0 600 300"
          width="100%"
          height="100%"
          onMouseLeave={() => setTooltip(null)}
        >
          {funnelData.map((item, index) => (
            <polygon
              key={index}
              points={item.points}
              fill={item.color}
              className={styles.funnelStep}
              onMouseMove={(e) => {
                const rect = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                setTooltip({
                  x: e.clientX - rect.left + 10,
                  y: e.clientY - rect.top - 10,
                  text: `${index} : ${item.value} (${item.percent})`
                });
              }}
            />
          ))}

          {/* Labels */}
          <text x="460" y="55" className={styles.label}>Total Views</text>
          <text x="380" y="140" className={styles.label}>Reached Paywall</text>
          <text x="335" y="205" className={styles.smallLabel}>Paid Coin Unlock</text>
          <text x="315" y="265" className={styles.smallLabel}>VIP Conversion</text>

          {/* Tooltip */}
          {tooltip && (
            <g>
              <rect
                x={tooltip.x}
                y={tooltip.y}
                rx="6"
                ry="6"
                width="140"
                height="34"
                fill="#fff"
                stroke="#e5e7eb"
              />
              <text
                x={tooltip.x + 10}
                y={tooltip.y + 22}
                fontSize="12"
                fill="#111"
              >
                {tooltip.text}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className={styles.stats}>
        <div className={styles.statBox}>
          <h4>Paid Coin Conv.</h4>
          <p className={styles.value}>5.7%</p>
          <div className={styles.noteDivider}></div>
          <span>of paywall viewers</span>
        </div>

        <div className={`${styles.statBox} ${styles.pink}`}>
          <h4>VIP Conversion</h4>
          <p className={styles.value}>3.1%</p>
          <span>of paywall viewers</span>
        </div>
      </div>
    </div>
  );
};

export default FunnelChartCard;
