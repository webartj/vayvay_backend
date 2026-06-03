import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from '../../AnalticsCss/components.module.css';
import { BarChart3 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label, currency, lines }) => {
  if (!active || !payload?.length) return null;

  const payloadMap = Object.fromEntries(
    payload.map((p) => [p.dataKey, p])
  );

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ marginBottom: '6px', fontWeight: 600 }}>
        {label}
      </div>

      {lines.map((line) => {
        const item = payloadMap[line.dataKey];
        if (!item) return null;

        return (
          <div
            key={line.dataKey}
            style={{ color: line.color, fontSize: '14px' }}
          >
            {line.name}: {currency}{item.value}
          </div>
        );
      })}
    </div>
  );
};


const ChartCard = ({ title, subtitle, data, lines, currency = '₹' }) => {
  const isValidData = Array.isArray(data) && data.length > 0;
  

  return (
    <div className={styles.chartCard}>
      <div className={styles.chartCardHeader}>
        <h3 className={styles.chartCardTitle}>{title}</h3>
        <p className={styles.chartCardSubtitle}>{subtitle}</p>
      </div>

      <div className={styles.chartContainer}>
        {isValidData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

              <XAxis
                dataKey="date"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
              />

              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                tickFormatter={(value) => `${currency}${value}`}
              />

              <Tooltip
                content={
                  <CustomTooltip
                    currency={currency}
                    lines={lines}
                  />
                }
              />


              <Legend
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
                payload={[
                  lines[0], // Paid Coin Revenue
                  lines[1], // Total Revenue
                  lines[2], // VIP Revenue
                ].map((line) => ({
                  id: line.dataKey,
                  value: line.name,
                  type: 'line',
                  color: line.color,
                }))}
              />



              {lines?.map((line, index) => (
                <Line
                  key={index}
                  type="monotone"
                  dataKey={line.dataKey}
                  stroke={line.color}
                  strokeWidth={2}
                  dot={false}
                  name={line.name}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.noDataContainer}>
            <BarChart3 className={styles.noDataIcon} />
            <span className={styles.noDataText}>
              No Data Available
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartCard;
