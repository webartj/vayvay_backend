import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DollarSign, Coins, CreditCard, TrendingUp, BarChart3 } from "lucide-react";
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
import NewTitle from '../extra/Title';
import { KPICard } from "../component/dashboard/KPICard";
import { ImageWithFallback } from "../component/figma/ImageWithFallback";
import InfoTooltip from "../extra/InfoTooltip";
import styles from "../styles/Monetization.module.css";
import {
    getRevenueAnalytics,
    getPaidRevenueTrend,
    getPaidRevenue,
    getTopRevenueEpisodes,
    getSeriesRevenueBreakdown,
    getRevenueBreakdown
} from '../store/monetizationSlice';
import { getSetting } from '../store/settingSlice';
import { usePermission } from '../hooks/usePermission';

const Monetization = () => {
    const { can } = usePermission();
    const canList = can("Monetization", "List");

    const [startDate, setStartDate] = useState("All");
    const [endDate, setEndDate] = useState("All");

    const dispatch = useDispatch();

    const {
        revenueAnalytics,
        paidRevenueTrend,
        revenueBySeries,
        topPaidEpisodes,
        episodeData,
        seriesData,
        revenueBreakdown,
        isPaidRevenueTrendFetched,
        isPaidRevenueFetched,
        isTopRevenueEpisodesFetched,
        isRevenueBreakdownFetched,
    } = useSelector((state) => state.monetization);

    const currency = useSelector((state) => state.setting.currency);

    useEffect(() => {
        if (canList) {
            dispatch(getSetting());
        }
    }, [dispatch, canList]);

    useEffect(() => {
        if (canList) {
            dispatch(getRevenueAnalytics({ startDate, endDate }));
            dispatch(getPaidRevenueTrend({ startDate, endDate }));
            dispatch(getPaidRevenue({ startDate, endDate }));
            dispatch(getTopRevenueEpisodes({ startDate, endDate }));
            dispatch(getSeriesRevenueBreakdown({ startDate, endDate }));
            dispatch(getRevenueBreakdown({ startDate, endDate }));
        }
    }, [startDate, endDate, dispatch, canList]);

    const COLORS = ['#2563EB', '#F97316', '#16A34A', '#F59E0B', '#9CA3AF', '#8b5cf6', '#ec4899'];

    const renderCustomizedLabel = (props) => {
        const { cx, cy, midAngle, outerRadius, value, index } = props;
        const RADIAN = Math.PI / 180;
        const radius = outerRadius + 25;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        return (
            <text
                x={x}
                y={y}
                fill={COLORS[index % COLORS.length]}
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                fontSize={16}
                fontWeight="500"
            >
                {`${currency || "₹"}${value?.toLocaleString()}`}
            </text>
        );
    };

    const revenueCards = [
        {
            label: "Total Revenue",
            value: ` ${currency || "$"} ${revenueAnalytics?.totalRevenue || 0}`,
            icon: DollarSign,
            color: "#16A34A",
            tooltip: ({ children }) => (
                <InfoTooltip
                    title="Total Revenue"
                    content={[
                        { label: "Description", description: "Total earnings from paid coin purchases and VIP subscriptions." },
                    ]}
                >
                    {children}
                </InfoTooltip>
            )
        },
        {
            label: "Paid Coin Revenue",
            value: ` ${currency || "$"} ${revenueAnalytics?.coinRevenue || 0}`,
            change: revenueAnalytics?.coinRevenuePercentage || 0,
            icon: Coins,
            color: "#2563EB",
            showTrend: false,
            tooltip: ({ children }) => (
                <InfoTooltip
                    title="Paid Coin Revenue"
                    content={[
                        { label: "Description", description: "Revenue generated from user purchases of coin plans." },
                    ]}
                >
                    {children}
                </InfoTooltip>
            )
        },
        {
            label: "VIP Revenue",
            value: ` ${currency || "$"} ${revenueAnalytics?.vipRevenue || 0}`,
            change: revenueAnalytics?.vipRevenuePercentage || 0,
            icon: CreditCard,
            color: "#F97316",
            showTrend: false,
            tooltip: ({ children }) => (
                <InfoTooltip
                    title="VIP Revenue"
                    content={[
                        { label: "Description", description: "Revenue generated from user VIP subscriptions." },
                    ]}
                >
                    {children}
                </InfoTooltip>
            )
        },
        {
            label: "Revenue Growth",
            value: `${revenueAnalytics?.revenueGrowthPercentage || 0}%`,
            icon: TrendingUp,
            color: "#F59E0B",
            tooltip: ({ children }) => (
                <InfoTooltip
                    title="Revenue Growth"
                    content={[
                        { label: "Description", description: "The percentage increase or decrease in total revenue compared to the previous period." },
                    ]}
                >
                    {children}
                </InfoTooltip>
            )
        },
    ];

    const pieChartData = revenueBySeries?.map((item, index) => ({
        name: item.seriesName,
        value: item.revenue,
        color: COLORS[index % COLORS.length]
    })) || [];

    const barChartData = topPaidEpisodes?.map(item => ({
        name: `${item.seriesName.substring(0, 10)}... Ep${item.episodeNumber}`,
        fullName: `${item.seriesName} - Ep${item.episodeNumber}`,
        revenue: item.revenue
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
                            name={`Monetization`}
                            subtitle={`VIP subscriptions and paid coin revenue analytics`}
                        />
                    </div>

                    <div className={styles.cardsGrid}>
                        {revenueCards.map((card, index) => (
                            <KPICard
                                key={index}
                                label={card.label}
                                value={card.value}
                                change={card.change}
                                showTrend={card.showTrend}
                                icon={card.icon}
                                iconColor={card.color}
                                tooltip={card.tooltip}
                            />
                        ))}
                    </div>

                    <div className={styles.chartGrid}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Revenue Trend</h3>
                            <p className={styles.chartSubtitle}>Paid coin revenue & VIP subscriptions revenue trend</p>
                            {isPaidRevenueTrendFetched ? (
                              paidRevenueTrend && paidRevenueTrend.length > 0 ? (
                                <ResponsiveContainer width="100%" height={280}>
                                    <LineChart data={paidRevenueTrend}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                                        <YAxis tick={{ fontSize: 10 }} tickFormatter={(value) => `${value} ${currency || "$"}`} />
                                        <Tooltip formatter={(value, name) => [`${value} ${currency || "₹"}`, name]} />
                                        <Legend />
                                        <Line type="monotone" dataKey="paidCoinRevenue" stroke="#2563EB" strokeWidth={2} name="Coin Paid Revenue" />
                                        <Line type="monotone" dataKey="vipRevenue" stroke="#F97316" strokeWidth={2} name="VIP Subscriptions Revenue" />
                                    </LineChart>
                                </ResponsiveContainer>
                              ) : (
                                <div className={styles.noDataContainer}>
                                    <BarChart3 className={styles.noDataIcon} />
                                    <span className={styles.noDataText}>No Revenue Data</span>
                                </div>
                              )
                            ) : (
                              <div style={{ height: "280px" }} />
                            )}
                        </div>

                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Revenue by Series</h3>
                            <p className={styles.chartSubtitle}>Paid coin revenue & VIP subscriptions revenue distribution</p>
                            {isPaidRevenueFetched ? (
                              pieChartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={280}>
                                    <PieChart>
                                        <Pie
                                            data={pieChartData}
                                            dataKey="value"
                                            innerRadius={60}
                                            outerRadius={90}
                                            label={renderCustomizedLabel}
                                            labelLine={{ stroke: '#9CA3AF', strokeWidth: 1 }}
                                        >
                                            {pieChartData.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={COLORS[index % COLORS.length]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value, name) => [`${value} ${currency || "$"}`, name]} />
                                    </PieChart>
                                </ResponsiveContainer>
                              ) : (
                                <div className={styles.noDataContainer}>
                                    <BarChart3 className={styles.noDataIcon} />
                                    <span className={styles.noDataText}>No Series Revenue Data</span>
                                </div>
                              )
                            ) : (
                              <div style={{ height: "280px" }} />
                            )}
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>Top Revenue Episodes</h3>
                        <p className={styles.chartSubtitle}>Episodes by purchased coins</p>
                        {isPaidRevenueFetched ? (
                          barChartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={barChartData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                    <XAxis type="number" tick={{ fontSize: 12 }} />
                                    <YAxis dataKey="name" type="category" width={150} tick={{ fontSize: 10 }} />
                                    <Tooltip
                                        formatter={(value) => [`${value} ${currency || "$"}`, 'Revenue']}
                                        labelFormatter={(value, payload) => {
                                            if (payload && payload.length > 0) {
                                                return payload[0].payload.fullName || value;
                                            }
                                            return value;
                                        }}
                                    />
                                    <Bar dataKey="revenue" fill="#16A34A" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                          ) : (
                            <div className={styles.noDataContainer}>
                                <BarChart3 className={styles.noDataIcon} />
                                <span className={styles.noDataText}>No Top Earner Data</span>
                            </div>
                          )
                        ) : (
                          <div style={{ height: "280px" }} />
                        )}
                    </div>

                    <div className={styles.tableCard}>
                        <div className={styles.tableHeader}>
                            <h3 className={styles.tableTitle}>Top 10 Revenue Episodes</h3>
                            <span className={styles.chartSubtitle}>Paid coins vs VIP revenue breakdown</span>
                        </div>

                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>No</th>
                                        <th style={{ textAlign: "left" }}>Episode</th>
                                        <th>Access</th>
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
                                        <th>
                                            <div className="d-flex gap-1 align-items-center justify-content-center">
                                                Split
                                                <InfoTooltip
                                                    content={[
                                                        { label: "Description", description: "Total revenue generated by the series divided by the number of episodes." },
                                                    ]}
                                                />
                                            </div>
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {!isTopRevenueEpisodesFetched ? (
                                        <tr>
                                            <td colSpan="7">
                                                <div style={{ height: "200px" }} />
                                            </td>
                                        </tr>
                                    ) : episodeData && episodeData.length > 0 ? (
                                        episodeData.map((row, index) => (
                                            <tr key={row.episodeId || index}>
                                                <td className={styles.blackColor}>{index + 1}</td>
                                                <td>
                                                    <div className={styles.episodeCell}>
                                                        <div>
                                                            <p className={styles.epTitle}>{row.episode}</p>
                                                            <p className={styles.series}>{row.series}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className={row.type === "PAID" ? styles.badgePaid : styles.badgeFree}>
                                                        {row.type}
                                                    </span>
                                                </td>
                                                <td className={styles.blackColor}>
                                                    {currency || "$"}{Number(row?.paidCoinRevenue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td className={styles.blackColor}>
                                                    {currency || "$"}{Number(row?.vipRevenue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td className={styles.green} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                                    {currency || "$"}{Number(row?.totalRevenue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td>
                                                    <div className={styles.splitWrapper}>
                                                        <div className={styles.splitBar}>
                                                            <div className={styles.splitProgress} style={{ width: `${row?.split || 0}%` }}></div>
                                                        </div>
                                                        <span className={styles.splitText}>{row?.split || 0}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7">
                                                <div className={styles.noDataContainer}>
                                                    <BarChart3 className={styles.noDataIcon} />
                                                    <span className={styles.noDataText}>No Data Available</span>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className={styles.tableCard} style={{ marginTop: '24px' }}>
                        <div className={styles.tableHeader}>
                            <h3 className={styles.tableTitle}>Revenue Breakdown</h3>
                            <span className={styles.chartSubtitle}>Revenue distribution by category</span>
                        </div>

                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={{ textAlign: "left" }}>Category</th>
                                        <th>Amount</th>
                                        <th>Percentage</th>
                                        <th>Transactions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {!isRevenueBreakdownFetched ? (
                                        <tr>
                                            <td colSpan="4">
                                                <div style={{ height: "200px" }} />
                                            </td>
                                        </tr>
                                    ) : revenueBreakdown && revenueBreakdown.length > 0 ? (
                                        revenueBreakdown.map((row, index) => (
                                            <tr key={index}>
                                                <td className={styles.textBold} style={{ textAlign: "left" }}>{row.category}</td>
                                                <td className={styles.green}>
                                                    {currency || "$"}{row.amount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td>
                                                    <div className={styles.completionWrap}>
                                                        <div className={styles.smallBar}>
                                                            <div className={styles.progress} style={{ width: `${row.percentage}%`, backgroundColor: '#dc2f5c' }}></div>
                                                        </div>
                                                        <span className={styles.progressText}>{row.percentage}%</span>
                                                    </div>
                                                </td>
                                                <td className={styles.blackColor}>{row.transactions?.toLocaleString()}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4">
                                                <div className={styles.noDataContainer}>
                                                    <BarChart3 className={styles.noDataIcon} />
                                                    <span className={styles.noDataText}>No Data Available</span>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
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

Monetization.getLayout = (page) => <RootLayout>{page}</RootLayout>;
export default Monetization;
