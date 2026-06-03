import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { KPICard } from "../component/dashboard/KPICard";
import {
  Coins,
  CreditCard,
  PlayCircle,
  Gift,
  Database,
  CircleDollarSign,
  BarChart3
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import RootLayout from "../component/layout/Layout";
import styles from "../styles/CoinsEconomy.module.css";
import {
  getAdminCoinAnalytics,
  getAdminCoinCharts,
  getTopEpisodesByCoinUsage,
} from "../store/coinPlanSlice";
import { getSetting } from "../store/settingSlice";
import NewTitle from "../extra/Title";
import InfoTooltip from "../extra/InfoTooltip";
import { usePermission } from "../hooks/usePermission";


const CoinsEconomy = () => {
  const { can } = usePermission();
  const canList = can("Coins Economy", "List");

  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");

  const dispatch = useDispatch();
  const { analytics, topEpisodes, coinCharts, isCoinChartsFetched, isTopEpisodesFetched } = useSelector(
    (state) => state.coinPlan,
  );

  useEffect(() => {
    if (canList) {
      dispatch(getSetting());
    }
  }, [dispatch, canList]);

  useEffect(() => {
    if (canList && startDate && endDate) {
      dispatch(getAdminCoinAnalytics({ startDate, endDate }));
      dispatch(getTopEpisodesByCoinUsage({ startDate, endDate }));
      dispatch(getAdminCoinCharts({ startDate, endDate }));
    }
  }, [startDate, endDate, dispatch, canList]);

  const coinsCards = [
    {
      label: "Total Coins",
      value: (analytics?.totalCoinsSpent || 0).toLocaleString(),
      icon: Coins,
      color: "#F59S0B",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Total Coins"
          content={[
            { label: "Description", description: "The total number of coins spent by users within the selected timeframe. (Paid Coins + Ad Coins + Daily Task Coins )" },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Paid Coins",
      value: (analytics?.purchasedCoinsUsed || 0).toLocaleString(),
      icon: Coins,
      color: "#2563EB",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Paid Coins"
          content={[
            { label: "Description", description: "Coins spent that were purchased through coin plans." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Ad Coins",
      value: (analytics?.adCoinsUsed || 0).toLocaleString(),
      icon: Coins,
      color: "#F97316",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Ad Coins"
          content={[
            { label: "Description", description: "Coins earned by users from watching advertisements." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Daily Task Coins",
      value: (analytics?.dailyCoinsUsed || 0).toLocaleString(),
      icon: Coins,
      color: "#16A34A",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Daily Task Coins"
          content={[
            { label: "Description", description: "Coins earned by users for completing daily tasks." },
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
  ];

  const coinSourceTrend = coinCharts?.trend?.map((item) => ({
    month: item.date,
    paid: item.paidCoins,
    ad: item.adCoins,
    task: item.dailyTaskCoins,
  })) || [];

  const distributionData = coinCharts?.distribution
    ? [
      { name: "Paid Coins", value: coinCharts.distribution.paidCoinsPercentage, color: "#2563EB" },
      { name: "Ad Coins", value: coinCharts.distribution.adCoinsPercentage, color: "#F97316" },
      { name: "Daily Tasks Coins", value: coinCharts.distribution.dailyTaskCoinsPercentage, color: "#16A34A" },
    ]
    : [];

  const topEpisodesByCoin = (topEpisodes?.data || topEpisodes)?.map((item) => ({
    name: `${item.seriesName} - (Ep ${item.episodeNumber})`,
    paidCoins: item.paidCoins || 0,
    adCoins: item.adCoins || 0,
    dailyTaskCoins: item.dailyTaskCoins || 0,
    totalCoins: item.totalCoins || (item.paidCoins || 0) + (item.adCoins || 0) + (item.dailyTaskCoins || 0),
  })) || [];

  return (
    <div className="userPage">
      {canList ? (
        <div className={styles.container}>
          <div className="dashboardHeader mb-3 !p-0">
            <NewTitle
              dayAnalyticsShow={true}
              titleShow={true}
              setEndDate={setEndDate}
              setStartDate={setStartDate}
              startDate={startDate}
              endDate={endDate}
              name={`Coins Economy`}
              subtitle={`Track coin sources, usage, and monetization impact`}
            />
          </div>

          <div className={styles.cardsGrid}>
            {coinsCards.map((card, index) => (
              <KPICard
                key={index}
                label={card.label}
                value={card.value}
                icon={card.icon}
                iconColor={card.color}
                tooltip={card.tooltip}
              />
            ))}
          </div>

          <div className={styles.chartGrid}>
            <div className={`${styles.card} ${styles.largeCard}`}>
              <h3 className={styles.title}>Coin Source Trend</h3>
              <p className={styles.chartSubtitle}>Breakdown of coin sources including Ads, Paid, and Tasks.</p>

              {!isCoinChartsFetched ? (
                <div style={{ height: "280px" }} />
              ) : coinSourceTrend.length > 0 && coinSourceTrend.some(item => item.paid > 0 || item.ad > 0 || item.task > 0) ? (
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={coinSourceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="paid" stroke="#2563EB" strokeWidth={2} name="Paid Coins Reward" />
                    <Line type="monotone" dataKey="ad" stroke="#F97316" strokeWidth={2} name="Ad Coins Reward" />
                    <Line type="monotone" dataKey="task" stroke="#16A34A" strokeWidth={2} name="Daily Task Coins Reward" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className={styles.noDataContainer}>
                  <BarChart3 className={styles.noDataIcon} />
                  <span className={styles.noDataText}>No Usage Data</span>
                </div>
              )}
            </div>

            <div className={styles.card}>
              <h3 className={styles.title}>Distribution</h3>
              <p className={styles.chartSubtitle}>Coin source distribution by percentage.</p>
              {!isCoinChartsFetched ? (
                <div style={{ height: "280px" }} />
              ) : distributionData.length > 0 && distributionData.some(item => item.value > 0) ? (
                <>
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie data={distributionData} dataKey="value" innerRadius={60} outerRadius={90}>
                        {distributionData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className={styles.legendList}>
                    {distributionData.map((item) => (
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
                  <span className={styles.noDataText}>No Distribution Data</span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.highlightGrid}>
            <div className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <p className={styles.smallLabel}>Paid Coins Ratio</p>
                  <p className={styles.bigValue}>
                    {analytics?.paidCoinsRatio || 0}%
                  </p>
                </div>
                <InfoTooltip
                  title="Paid Coin Ratio"
                  content={[
                    { label: "Description", description: "Percentage of total coins spent that were purchased." },
                  ]}
                >
                  <div className={`${styles.iconBox} ${styles.blue}`}>
                    <CreditCard size={20} />
                  </div>
                </InfoTooltip>
              </div>
              <p className={styles.desc}>Percentage of coins from purchases</p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <p className={styles.smallLabel}>Ad Coins Ratio</p>
                  <p className={styles.bigValue}>
                    {analytics?.adFreeCoinsRatio || 0}%
                  </p>
                </div>
                <InfoTooltip
                  title="Free Coins from Ads"
                  content={[
                    { label: "Description", description: "Percentage of total coins spent that were earned from ads." },
                  ]}
                >
                  <div className={`${styles.iconBox} ${styles.orange}`}>
                    <PlayCircle size={20} />
                  </div>
                </InfoTooltip>
              </div>
              <p className={styles.desc}>Coins earned from watching ads</p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <p className={styles.smallLabel}>Daily Task Coins Ratio</p>
                  <p className={styles.bigValue}>
                    {analytics?.dailyFreeCoinsRatio || 0}%
                  </p>
                </div>
                <InfoTooltip
                  title="Daily Task Coins"
                  content={[
                    { label: "Description", description: "Percentage of total coins spent that were earned from daily tasks." },
                  ]}
                >
                  <div className={`${styles.iconBox} ${styles.green}`}>
                    <Gift size={20} />
                  </div>
                </InfoTooltip>
              </div>
              <p className={styles.desc}>Coins from daily task completion</p>
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.title}>Top Episodes by Coin Usage</h3>
            <p className={styles.chartSubtitle}>Paid vs free coins breakdown</p>
            {!isTopEpisodesFetched ? (
              <div style={{ height: "280px" }} />
            ) : topEpisodesByCoin.length > 0 && topEpisodesByCoin.some(item => item.totalCoins > 0) ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={topEpisodesByCoin} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis type="number" fontSize={12} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={250}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip cursor={{ fill: "transparent" }} />
                  <Legend verticalAlign="bottom" height={36} />
                  <Bar dataKey="paidCoins" stackId="a" fill="#F97316" name="Paid Coins" />
                  <Bar dataKey="adCoins" stackId="a" fill="#2563EB" name="Ad Coins" />
                  <Bar dataKey="dailyTaskCoins" stackId="a" fill="#16A34A" radius={[0, 4, 4, 0]} name="Daily Task Coins" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className={styles.noDataContainer}>
                <BarChart3 className={styles.noDataIcon} />
                <span className={styles.noDataText}>No Usage Data</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-5 text-center">
          <h5>You do not have permission to view this module.</h5>
        </div>
      )}
    </div>
  );
};

CoinsEconomy.getLayout = (page) => <RootLayout>{page}</RootLayout>;
export default CoinsEconomy;
