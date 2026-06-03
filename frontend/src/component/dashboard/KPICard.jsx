import { TrendingUp, TrendingDown } from "lucide-react";
import styles from "../../styles/SeriesAnalytics.module.css";

export function KPICard({
  label,
  value,
  change,
  icon: Icon,
  iconColor = "#2563EB",
  showTrend = true,
  tooltip: Tooltip,
}) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <div className={styles.kpiCard}>
      <div className={styles.kpiCardInner}>
        <div className={styles.kpiContent}>
          <div className="d-flex align-items-center gap-2 mb-2">
            <p className={styles.kpiLabel} style={{ marginBottom: 0 }}>{label}</p>
          </div>

          <p className={styles.kpiValue}>{value}</p>

          {change !== undefined && (
            <div className={styles.kpiChangeRow}>
              {showTrend && isPositive && <TrendingUp className={styles.kpiTrendUp} />}
              {showTrend && isNegative && <TrendingDown className={styles.kpiTrendDown} />}
              <span
                className={`${styles.kpiChange} ${isPositive
                  ? styles.positive
                  : isNegative
                    ? styles.negative
                    : styles.neutral
                  }`}
              >
                {showTrend && change > 0 ? "+" : ""}
                {change}%
              </span>
            </div>
          )}
        </div>

        <div
          className={styles.kpiIcon}
          style={{ backgroundColor: `${iconColor}15` }}
        >
          {Tooltip ? (
            <Tooltip>
              <Icon className={styles.kpiIconSvg} style={{ color: iconColor }} />
            </Tooltip>
          ) : (
            <Icon className={styles.kpiIconSvg} style={{ color: iconColor }} />
          )}
        </div>
      </div>
    </div>
  );
}
