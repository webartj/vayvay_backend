"use client";

import React, { useEffect, useState } from "react";
import { KPICard } from "../component/dashboard/KPICard";
import {
  Users,
  Film,
  PlayCircle,
  DollarSign,
  Clock,
  TrendingUp,
  Eye,
} from "lucide-react";
import {
  AreaChart,
  Area,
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
import styles from "../styles/Overview.module.css";
import { BarChart3 } from 'lucide-react';
import NewTitle from '../extra/Title';

import { useDispatch, useSelector } from "react-redux";
import {
  getDashboardOverview,
  getPaidRevenueTrend,
  getSeriesRevenueBreakdown,
} from "../store/overviewSlice";
import { getSetting } from "../store/settingSlice";
import InfoTooltip from "../extra/InfoTooltip";
import { usePermission } from "../hooks/usePermission";

const EmptyChartState = () => (
  <div className={styles.noDataContainer}>
    <BarChart3 className={styles.noDataIcon} />
    <span className={styles.noDataText}>
      No Data Available
    </span>
  </div>
);

const Overview = () => {

  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");
  const [mounted, setMounted] = useState(false);

  const { overviewData, revenueTrendData, seriesRevenueData, isRevenueTrendFetched, isSeriesRevenueFetched, isOverviewFetched } = useSelector(
    (state) => state.overview
  );

  const currency = useSelector((state) => state.setting.currency) || "$";

  useEffect(() => {
    dispatch(getSetting());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getDashboardOverview({ startDate, endDate }));
    dispatch(getPaidRevenueTrend({ startDate, endDate }));
    dispatch(getSeriesRevenueBreakdown({ startDate, endDate }));
  }, [dispatch, startDate, endDate]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const kpiCards = [
    {
      label: "Total Users",
      value: overviewData?.users?.total || 0,
      change: overviewData?.users?.change || 0,
      icon: Users,
      iconColor: "#DC2F5C",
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
      label: "Total Series",
      value: overviewData?.series?.total || 0,
      change: overviewData?.series?.change || 0,
      icon: Film,
      iconColor: "#F97316",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Series"
          content={[
            { label: "Description", description: "Total number of series created during the selected time period." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Total Episodes",
      value: overviewData?.episodes?.total || 0,
      change: overviewData?.episodes?.change || 0,
      icon: PlayCircle,
      iconColor: "#16A34A",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Episodes"
          content={[
            { label: "Description", description: "Total number of episodes published across all series in this period." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Total Views",
      value: `${overviewData?.views?.total || 0}`,
      change: overviewData?.views?.change || 0,
      icon: Eye,
      iconColor: "#E91E63",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Views"
          content={[
            { label: "Description", description: "Total number of views across all episodes." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Watch Time",
      value: `${overviewData?.watchTime?.hours || 0} Hour`,
      change: overviewData?.watchTime?.change || 0,
      icon: Clock,
      iconColor: "#8B5CF6",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Watch Time"
          content={[
            { label: "Description", description: "The cumulative time (in hours) users spent watching content." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Total Revenue",
      value: `${currency || "$"}${overviewData?.revenue?.total || 0}`,
      change: overviewData?.revenue?.change || 0,
      icon: DollarSign,
      iconColor: "#F59E0B",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Revenue"
          content={[
            { label: "Description", description: "Total earnings from paid coin revenue and VIP subscriptions revenue." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
  ];

  const revenueData =
    revenueTrendData?.map((item) => ({
      date: item.date,
      paid: Number(item.paidCoinRevenue || 0),
      vip: Number(item.vipRevenue || 0),
      total: Number(item.totalRevenue || 0),
    })) || [];

  const hasRevenueData = revenueData.length > 0;

  const totalCoins = overviewData?.coinsSpent?.total || 0;
  const paidCoins = overviewData?.coinsSpent?.paid || 0;
  const freeCoins = overviewData?.coinsSpent?.free || 0;

  const coinsData = [
    {
      name: "Paid Coins",
      value: paidCoins,
      color: "#DC2F5C",
    },
    {
      name: "Free Coins",
      value: freeCoins,
      color: "#16A34A",
    },
  ];

  const hasCoinsData =
    totalCoins > 0 && (paidCoins > 0 || freeCoins > 0);

  const topSeries = seriesRevenueData || [];

  return (
    <div className="userPage">
      <div className={styles.wrapper}>
        <div className="dashboardHeader mb-3 !p-0">
          <NewTitle
            dayAnalyticsShow={true}
            titleShow={true}
            setEndDate={setEndDate}
            setStartDate={setStartDate}
            startDate={startDate}
            endDate={endDate}
            name={`Dashboard Overview`}
            subtitle={`Monitor your content performance and revenue metrics`}
          />
        </div>

        <div className={styles.kpiGrid}>
          {kpiCards.map((card, index) => (
            <KPICard key={index} {...card} />
          ))}
        </div>

        <div className={styles.chartGrid}>
          <div className={styles.card}>
            <h1 className={styles.cardTitle}>Revenue Trend</h1>
            <p className={styles.chartSubtitle}>Coin Revenue vs VIP Revenue</p>

            <div className={styles.chartContainer}>
              {mounted && isRevenueTrendFetched && hasRevenueData ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#DC2F5C" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#DC2F5C" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16A34A" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient id="colorVIP" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="paid" name="Paid Coin Revenue" stroke="#16A34A" strokeWidth={2} fill="url(#colorPaid)" />
                    <Area type="monotone" dataKey="vip" name="VIP Revenue" stroke="#F59E0B" strokeWidth={2} fill="url(#colorVIP)" />
                    <Area type="monotone" dataKey="total" name="Total Revenue" stroke="#DC2F5C" strokeWidth={2} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : mounted && isRevenueTrendFetched ? (
                <EmptyChartState />
              ) : (
                <div style={{ height: "280px" }} />
              )}
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.bottomTop} style={{ marginBottom: 0 }}>
              <div>
                <h3 className={styles.cardTitle}>Coins Breakdown</h3>
                <p className={styles.chartSubtitle}>Total coins spent by users</p>
              </div>
              <InfoTooltip
                title="Coins Breakdown"
                content={[
                  { label: "Total Coins Spent", description: "Total number of coins (both paid and free) spent to unlock content during the selected period." },
                  { label: "Paid Coins Spent", description: "Number of coins purchased with real money that were spent to unlock content during the selected period." },
                  { label: "Reward Coins Spent", description: "Number of coins earned from (ads coins reward, daily coins reward, login coins reward) that were spent to unlock content during the selected period." },
                ]}
              />
            </div>

            <div className={styles.chartContainer}>
              {mounted && isOverviewFetched && hasCoinsData ? (
                <>
                  <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                      <Pie
                        data={coinsData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {coinsData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value} Coins`, name]}
                        contentStyle={{
                          backgroundColor: "#FFF",
                          border: "1px solid #E5E7EB",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className={styles.chartCenterText}>
                        {totalCoins}
                      </text>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className={styles.legend}>
                    {coinsData.map((item) => (
                      <div key={item.name} className={styles.legendRow}>
                        <div className={styles.legendLeft}>
                          <div className={styles.dot} style={{ backgroundColor: item.color }} />
                          <span className={styles.legendText}>{item.name}</span>
                        </div>
                        <span className={styles.legendValue}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : mounted && isOverviewFetched ? (
                <EmptyChartState />
              ) : (
                <div style={{ height: "280px" }} />
              )}
            </div>
          </div>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h3 className={styles.cardTitle}>Top Performing Series</h3>
            <p className={styles.tableSubtitle}>Top 10 series performance overview</p>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>No</th>
                <th className="text-start">Series Name</th>
                <th>Episodes</th>
                <th>
                  <div className="d-flex gap-1 align-items-center justify-content-center">
                    Paid Revenue
                    <InfoTooltip
                      content={[
                        { label: "Paid Revenue", description: "SUM(Paid coins used for series episodes) × coinRate where coinRate = total money earned from coin plan purchases ÷ total coins purchased" },
                      ]}
                    />
                  </div>
                </th>
                <th>
                  <div className="d-flex gap-1 align-items-center justify-content-center">
                    VIP Revenue
                    <InfoTooltip
                      content={[
                        { label: "VIP Revenue", description: "Unique VIP views of series episodes × vipViewValue where vipViewValue = total VIP plan earnings ÷ total unique VIP viewers" },
                      ]}
                    />
                  </div>
                </th>
                <th>
                  <div className="d-flex gap-1 align-items-center justify-content-center">
                    Total Revenue
                    <InfoTooltip
                      content={[
                        {
                          label: "Total Revenue",
                          description: (
                            <>
                              Total Revenue = Paid Coin Revenue + VIP Revenue
                              <br />
                              Split (%) = (Paid Coin Revenue ÷ Total Revenue) × 100
                            </>
                          )
                        }
                      ]}
                    />
                  </div>
                </th>
                <th>Views</th>
                <th>
                  <div className="d-flex gap-1 align-items-center justify-content-center">
                    Revenue / Episode
                    <InfoTooltip
                      content={[
                        { label: "Revenue / Episode", description: "Total revenue generated by the series divided by the number of episodes." },
                      ]}
                    />
                  </div>
                </th>
                <th>
                  <div className="d-flex gap-1 align-items-center justify-content-center">
                    Engagement
                    <InfoTooltip
                      content={[
                        { label: "Engagement", description: "(total watch time of all episodes of that series / total possible watch time of all episodes of that series) * 100" },
                      ]}
                    />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {!isSeriesRevenueFetched ? (
                <tr>
                  <td colSpan={9} className="text-center">
                    <div style={{ height: "200px" }} />
                  </td>
                </tr>
              ) : topSeries.length > 0 ? (
                topSeries.map((series, i) => (
                  <tr key={series.seriesId || i}>
                    <td>{i + 1}</td>
                    <td className="text-start">{series.series}</td>
                    <td className="d-flex justify-content-center align-items-center">{series.episodes}</td>
                    <td>{currency || "$"}{series.paidCoinRevenue?.toLocaleString()}</td>
                    <td className={styles.purple}>{currency || "$"}{series.vipRevenue?.toLocaleString()}</td>
                    <td className={styles.green}>{currency || "$"}{Number(series.totalRevenue || 0).toLocaleString()}</td>
                    <td>
                      <div className="d-flex justify-content-center align-items-center">
                        <Eye className="me-1" color="#6b7280" size={15} />
                        {series.totalViews?.toLocaleString()}
                      </div>
                    </td>
                    <td>{currency || "$"}{series.revenuePerEpisode?.toLocaleString()}</td>
                    <td>
                      <div className={styles.progressWrap}>
                        <div className={styles.progressBg}>
                          <div className={styles.progress} style={{ width: `${series.engagementRate}%` }} />
                        </div>
                        <span>{series.engagementRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center">
                    <EmptyChartState />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.bottomGrid}>
          <div className={`${styles.gradientCard} ${styles.pink}`}>
            <div className={styles.bottomTop}>
              <div>
                <p className={styles.smallLabel}>Engagement Rate</p>
                <p className={styles.bigValue}>{overviewData?.engagementRate?.rate || 0}%</p>
              </div>
              <InfoTooltip
                title="Engagement Rate"
                content={[
                  { label: "Description", description: "Percentage of viewers who reach the point in episodes where content becomes paid-only, indicating monetization effectiveness." },
                ]}
              >
                <TrendingUp className={styles.icon} />
              </InfoTooltip>
            </div>
            <p className={styles.desc}>Average user engagement across all content</p>
          </div>
          <div className={`${styles.gradientCard} ${styles.orange}`}>
            <div className={styles.bottomTop}>
              <div>
                <p className={styles.smallLabel}>Avg Revenue Per Episode</p>
                <p className={styles.bigValue}>{currency || "$"}{overviewData?.avgPaidRevenuePerEpisode || 0}</p>
              </div>
              <InfoTooltip
                title="Avg Revenue Per Episode"
                content={[
                  { label: "Description", description: "Average revenue generated per episode from paid content, calculated by dividing total paid revenue by the number of locked episodes." },
                ]}
              >
                <DollarSign className={styles.icon} />
              </InfoTooltip>
            </div>
            <p className={styles.desc}>Average revenue generated per episode</p>
          </div>
        </div>
      </div>
    </div>
  );
};

Overview.getLayout = function (page) {
  return <RootLayout>{page}</RootLayout>;
};

export default Overview;
