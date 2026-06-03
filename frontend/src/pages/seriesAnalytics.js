import React, { useEffect, useState } from "react";
import { KPICard } from "../component/dashboard/KPICard";
import {
  Film,
  TrendingUp,
  Eye,
  DollarSign,
  ChevronRight,
  InfoIcon,
  BarChart3
} from "lucide-react";

import styles from "../styles/SeriesAnalytics.module.css";
import RootLayout from "../component/layout/Layout";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import NewTitle from '../extra/Title';
import InfoTooltip from "../extra/InfoTooltip";
import Pagination from "../extra/Pagination";

import {
  getSeriesAnalytics,
  getSeriesAnalyticsStats
} from "../store/seriesAnalyticsSlice";

import { getSetting } from "../store/settingSlice";

const SeriesAnalytics = () => {
  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const { seriesData, stats, totalSeries, isFetched } = useSelector(
    (state) => state.seriesAnalytics
  );

  const currency = useSelector((state) => state.setting.currency);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };

  /* ---------------- API CALLS ---------------- */

  useEffect(() => {
    dispatch(getSetting());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      getSeriesAnalytics({
        startDate,
        endDate,
        start: page,
        limit: size
      })
    );

    dispatch(
      getSeriesAnalyticsStats({
        startDate,
        endDate
      })
    );
  }, [dispatch, startDate, endDate, page, size]);

  /* ---------------- HIGHLIGHT CARDS (Same as old top 3) ---------------- */

  const highlightSeries = [
    {
      label: "Highest Revenue Series",
      value: stats?.top?.highestRevenue?.name || "N/A",
      meta: `${currency || "$"}${typeof stats?.top?.highestRevenue?.totalRevenue === "number"
        ? stats.top.highestRevenue.totalRevenue.toFixed(2)
        : "0.00"
        }`,
      icon: DollarSign,
      color: "#16A34A",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Highest Revenue Series"
          content={[
            { label: "Description", description: "The series generating the highest total revenue from coin purchases and VIP subscriptions." },
            { label: "Calculation", description: "Combines revenue from coin plan purchases and VIP subscriptions across all episodes." }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Best Engagement Series",
      value: stats?.top?.bestEngagement?.name || "N/A",
      meta: `${typeof stats?.top?.bestEngagement?.avgCompletion === "number"
        ? stats.top.bestEngagement.avgCompletion.toFixed(2)
        : "0"
        }%`,
      icon: TrendingUp,
      color: "#DC2F5C",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Best Engagement Series"
          content={[
            { label: "Description", description: "The series with the highest viewer engagement measured by completion rate." },
            { label: "Calculation", description: "Completion rate = (total watch time / total episode duration) × 100 across all views." }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Most Viewed Series",
      value: stats?.top?.mostViewed?.name || "N/A",
      meta: `${stats?.top?.mostViewed?.views || 0} views`,
      icon: Eye,
      color: "#F97316",
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Most Viewed Series"
          content={[
            { label: "Description", description: "The series with the highest number of total views across all episodes." }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    }
  ];

  /* ---------------- KPI CARDS (Same as old bottom metrics) ---------------- */

  const analyticsKPI = [
    {
      label: "Avg Episodes per Series",
      value: `${stats?.averages?.avgFreeEpisodes || 0}/series`,
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Avg Episodes per Series"
          content={[
            { label: "Description", description: "The average number of episodes across all series in the platform." },
            { label: "Calculation", description: "SUM(All episodes of each series) / total series" }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Avg Free Episodes",
      value: `${stats?.averages?.avgEpisodesPerSeries || 0} episodes`,
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Avg Free Episodes"
          content={[
            { label: "Description", description: "The average number of free episodes available per series." },
            { label: "Calculation", description: "SUM(All free episodes of each series) / total series" }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Avg Completion Rate",
      value: `${stats?.averages?.avgCompletionRate || 0}%`,
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Avg Completion Rate"
          content={[
            { label: "Description", description: "The average viewer completion rate across all series." },
            { label: "Calculation", description: "SUM(AVG completion of each series) / total series" }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    },
    {
      label: "Avg Revenue per Series",
      value: `${currency || "$"}${stats?.averages?.avgRevenuePerSeries || 0}`,
      tooltip: ({ children }) => (
        <InfoTooltip
          title="Avg Revenue per Series"
          content={[
            { label: "Description", description: "The average total revenue generated per series." },
            { label: "Calculation", description: "SUM(Total revenue of each series) / total series" }
          ]}
        >
          {children}
        </InfoTooltip>
      )
    }
  ];

  const EmptyChartState = () => (
    <div className={styles.noDataContainer}>
      <BarChart3 className={styles.noDataIcon} />
      <span className={styles.noDataText}>
        No Data Available
      </span>
    </div>
  );

  return (
    <div className="userPage">
      <div className={styles.seriesAnalytics}>
        <div className="dashboardHeader mb-3 !p-0">
          <NewTitle
            dayAnalyticsShow={true}
            titleShow={true}
            setEndDate={setEndDate}
            setStartDate={setStartDate}
            startDate={startDate}
            endDate={endDate}
            name={`Series Analytics`}
            subtitle={`Track performance and monetization across all series`}
          />
        </div>

        {/* ---------------- Highlight Cards ---------------- */}
        <div className={styles.highlightGrid}>
          {highlightSeries.map((item, index) => (
            <div key={index} className={styles.highlightCard}>
              <div className={styles.highlightHeader}>
                <div>
                  <p className={styles.highlightLabel}>{item.label}</p>
                  <p className={styles.highlightTitle}>{item.value}</p>
                  <p className={styles.highlightMeta}>{item.meta}</p>
                </div>

                <div
                  className={styles.highlightIcon}
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  {item.tooltip ? (
                    <item.tooltip>
                      <item.icon style={{ color: item.color }} size={20} />
                    </item.tooltip>
                  ) : (
                    <item.icon style={{ color: item.color }} size={20} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---------------- KPI Cards ---------------- */}
        <div className={styles.kpiGrid}>
          {analyticsKPI.map((kpi, index) => (
            <KPICard
              key={index}
              label={kpi.label}
              value={kpi.value}
              icon={Film}
              iconColor="#DC2F5C"
              tooltip={kpi.tooltip}
            />
          ))}
        </div>

        <div className={styles.tableWrapper}>
          <div className={styles.header}>
            <h3 className={styles.title}>All Series</h3>
          </div>

          <div className={styles.desktopTable}>
            <table>
              <thead>
                <tr>
                  <th>NO</th>
                  <th style={{ textAlign: "left" }}>Series Name</th>
                  <th>Created</th>
                  <th>Episodes</th>
                  <th>Free / Paid</th>
                  <th>Views</th>
                  <th >
                    <div className="d-flex align-items-center gap-2">
                      Engagement
                      <InfoTooltip
                        title="Engagement"
                        content={[
                          { label: "Description", description: "The engagement level of the series, calculated based on viewer interaction and retention." },
                          { label: "Calculation", description: "(Total watch time of all episodes / Total duration of all episodes) * 100" }
                        ]}
                      >
                        <InfoIcon size={16} />
                      </InfoTooltip>
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center gap-2">
                      Coin Revenue
                      <InfoTooltip
                      content={[
                        { label: "Coin Revenue", description: "SUM(Paid coins used for series episodes) × coinRate where coinRate = total money earned from coin plan purchases ÷ total coins purchased" },
                      ]}
                    />
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center gap-2">
                      VIP Revenue
                      <InfoTooltip
                      content={[
                        { label: "VIP Revenue", description: "Unique VIP views of series episodes × vipViewValue where vipViewValue = total VIP plan earnings ÷ total unique VIP viewers" },
                      ]}
                    />
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center gap-2">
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
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {!isFetched ? (
                  <tr>
                    <td colSpan={11} className="text-center">
                      <div style={{ height: "280px" }} />
                    </td>
                  </tr>
                ) : seriesData && seriesData.length > 0 ? (
                  seriesData.map((series, index) => (
                    <tr key={series._id}>
                      {/* NO */}
                      <td>{(page - 1) * size + index + 1}</td>

                      {/* Series Name */}
                      <td className="text-black" style={{ textAlign: "left" }}>
                        <div className="d-flex align-items-center gap-2">
                          {/* <img
                            src={series.thumbnail || "/images/default-movie-poster.jpg"}
                            alt={series.name}
                            width={70}
                            height={100}
                            style={{ objectFit: 'cover', borderRadius: '8px' }}
                          /> */}
                          {series.name}
                        </div>
                      </td>

                      {/* Created */}
                      <td>
                        {series.created || series.createdAt?.split("T")[0]}
                      </td>

                      {/* Episodes */}
                      <td>{series.episodes || 0}</td>

                      {/* Free / Paid */}
                      <td>
                        <span className={styles.free}>
                          {series.freeEpisodes || 0}
                        </span>{" "}
                        /{" "}
                        <span className={styles.paid}>
                          {series.paidEpisodes || 0}
                        </span>
                      </td>


                      {/* Views */}
                      <td>
                        <div className="d-flex justify-content-center align-items-center">
                          <Eye className="me-1" color="#6b7280" size={15} />
                          {series.views?.toLocaleString()}
                        </div>
                      </td>

                      {/* Engagement (same design) */}
                      <td>
                        <div className={styles.engagementWrap}>
                          <div className={styles.progress}>
                            <div
                              className={styles.progressFill}
                              style={{
                                width: `${series.avgCompletion || 0}%`
                              }}
                            />
                          </div>
                          <span>{series.avgCompletion || 0}%</span>
                        </div>
                      </td>

                      {/* Coin Revenue */}
                      <td className={styles.blackColor}>
                        {currency || "$"}
                        {(series.coinRevenue || 0).toLocaleString()}
                      </td>

                      {/* VIP Revenue */}
                      <td className={styles.blackColor}>
                        {currency || "$"}
                        {(series.vipRevenue || 0).toLocaleString()}
                      </td>

                      {/* Total Revenue (existing design reused) */}
                      <td className={styles.revenue}>
                        {currency || "$"}
                        {(series.totalRevenue || 0).toLocaleString()}
                      </td>

                      {/* Actions */}
                      <td>
                        <Link
                          href={{
                            pathname: "/episodes",
                            query: {
                              seriesId: series?._id,
                              seriesName: series?.name,
                              seriesCreated:
                                series?.createdAt?.split("T")[0],
                              seriesEpisodes: series?.episodes,
                              type: "seriesAnalytics"
                            }
                          }}
                        >
                          <button className={styles.viewBtn}>
                            View Episodes <ChevronRight size={16} />
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={11} className="text-center">
                      <EmptyChartState />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="">
            <Pagination
              type={"server"}
              activePage={page}
              rowsPerPage={size}
              userTotal={totalSeries}
              setPage={setPage}
              handleRowsPerPage={handleRowsPerPage}
              handlePageChange={handlePageChange}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

SeriesAnalytics.getLayout = (page) => <RootLayout>{page}</RootLayout>;
export default SeriesAnalytics;
