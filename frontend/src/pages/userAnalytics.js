import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Users, UserPlus, Activity, TrendingUp, BarChart3 } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import RootLayout from "../component/layout/Layout";
import NewTitle from '../extra/Title';
import { KPICard } from "../component/dashboard/KPICard";
import InfoTooltip from "../extra/InfoTooltip";
import styles from "../styles/UserAnalytics.module.css";
import {
  getUserCards,
  getUserGrowthChart,
  getUserRetentionAndEngagement
} from '../store/userAnalyticsSlice';

const UserAnalytics = () => {
  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");

  const dispatch = useDispatch();
  const { userCards, growthChart, retentionEngagement, isLoading } = useSelector((state) => state.userAnalytics);

  useEffect(() => {
    dispatch(getUserCards({ startDate, endDate }));
    dispatch(getUserGrowthChart({ startDate, endDate }));
    dispatch(getUserRetentionAndEngagement({ startDate, endDate }));
  }, [startDate, endDate, dispatch]);

  const cards = [
    {
      label: "Total Users",
      value: (userCards?.totalUsers?.total || 0).toLocaleString(),
      icon: Users,
      color: "#2563EB",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Users"
          content={[
            { label: "Description", description: "Total number of users registered on the platform." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "New Users",
      value: (userCards?.newUsers?.total || 0).toLocaleString(),
      change: userCards?.newUsers?.change || 0,
      icon: UserPlus,
      color: "#16A34A",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="New Users"
          content={[
            { label: "Description", description: "Total number of users who registered for the first time during the selected period." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Active Rate",
      value: `${userCards?.activeRate?.total || 0}%`,
      change: userCards?.activeRate?.change || 0,
      icon: Activity,
      color: "#F97316",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Active Rate"
          content={[
            { label: "Description", description: "The percentage of registered users who were active during the selected period." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
  ];

  const engagementData = retentionEngagement?.engagement ? [
    { name: "Daily Active", value: parseFloat(retentionEngagement.engagement.dailyActive), color: "#2563EB" },
    { name: "Weekly Active", value: parseFloat(retentionEngagement.engagement.weeklyActive), color: "#16A34A" },
    { name: "Monthly Active", value: parseFloat(retentionEngagement.engagement.monthlyActive), color: "#F97316" },
  ] : [];

  const retentionData = retentionEngagement?.retention || [];

  return (
    <div className="userPage">
      <div className={styles.container}>
        <div className="dashboardHeader mb-3 !p-0">
          <NewTitle
            dayAnalyticsShow={true}
            titleShow={true}
            setEndDate={setEndDate}
            setStartDate={setStartDate}
            startDate={startDate}
            endDate={endDate}
            name={`User Analytics`}
            subtitle={`Track user engagement and growth metrics`}
          />
        </div>

        {/* KPI Cards */}
        <div className={styles.cardsGrid}>
          {cards.map((card, index) => (
            <KPICard
              key={index}
              label={card.label}
              value={card.value}
              change={card.change}
              icon={card.icon}
              iconColor={card.color}
              tooltip={card.tooltip}
            />
          ))}
        </div>

        {/* User Growth Chart */}
        <div className={styles.card}>
          <h3 className={styles.title}>User Growth</h3>
          <p className={styles.chartSubtitle}>User growth overview by active, new, and total users.</p>
          {growthChart && growthChart.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={growthChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="totalUsers" stroke="#2563EB" strokeWidth={2} name="Total Users" />
                <Line type="monotone" dataKey="newUsers" stroke="#16A34A" strokeWidth={2} name="New Users" />
                <Line type="monotone" dataKey="activeUsers" stroke="#F97316" strokeWidth={2} name="Active Users" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className={styles.noDataContainer}>
              <BarChart3 className={styles.noDataIcon} />
              <span className={styles.noDataText}>No Growth Data</span>
            </div>
          )}
        </div>

        {/* Retention + Engagement */}
        <div className={styles.chartGrid}>
          <div className={`${styles.card} ${styles.largeCard}`}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.title}>User Retention</h3>
                <p className={styles.chartSubtitle}>Retention rate of users measured across consecutive days.</p>
              </div>
              <InfoTooltip
                title="User Retention"
                content={[
                  { label: "User Retention", description: "User retention measures the percentage of users who return to the app over a specific period, such as daily, weekly, or monthly." },
                  { label: "How it works", description: "The chart displays the retention rate across consecutive days, showing how many users who were active on Day 0 returned on subsequent days (Day 1, Day 2, etc.)." },
                ]}
              />
            </div>
            {retentionData && retentionData.length > 0 && retentionData.some(item => parseFloat(item.retention) > 0) ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={retentionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="retention" fill="#2563EB" radius={[4, 4, 0, 0]} name="Retention" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className={styles.noDataContainer}>
                <BarChart3 className={styles.noDataIcon} />
                <span className={styles.noDataText}>No Retention Data</span>
              </div>
            )}
          </div>

          <div className={styles.card}>
            <h3 className={styles.title}>Engagement Breakdown</h3>
            <p className={styles.chartSubtitle}>Breakdown of active users based on daily, weekly, and monthly activity levels.</p>
            {engagementData.length > 0 && engagementData.some(item => item.value > 0) ? (
              <>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={engagementData} dataKey="value" innerRadius={60} outerRadius={90} paddingAngle={2}>
                      {engagementData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>

                <div className={styles.legendList}>
                  {engagementData.map((item) => (
                    <div key={item.name} className={styles.legendRow}>
                      <div className={styles.legendLeft}>
                        <div
                          className={styles.dot}
                          style={{ backgroundColor: item.color }}
                        />
                        <span className={styles.legendText}>{item.name}</span>
                      </div>
                      <span className={styles.legendValue}>{item.value}%</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className={styles.noDataContainer}>
                <BarChart3 className={styles.noDataIcon} />
                <span className={styles.noDataText}>No Engagement Data</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

UserAnalytics.getLayout = (page) => <RootLayout>{page}</RootLayout>;
export default UserAnalytics;
