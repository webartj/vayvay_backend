import React, { useEffect, useState, useMemo } from 'react';
import styles from '../AnalticsCss/episode.module.css';
import RootLayout from '../component/layout/Layout';
import {
  ArrowLeft,
  TrendingUp,
  Award,
  Zap,
  Play,
  ChevronLeft,
  Eye,
  DollarSign,
  InfoIcon,
  BarChart3
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { getEpisodeAnalyticsBySeries } from '../store/episodeAnalyticsSlice';
import ViewEpisodeVideoDialogue from '../component/episodeList/ViewEpisodeVideoDialogue';
import Link from 'next/link';
import Table from '../extra/Table';
import Pagination from '../extra/Pagination';
import { getSetting } from '../store/settingSlice';
import InfoTooltip from '../extra/InfoTooltip';
import { KPICard } from "../component/dashboard/KPICard";
import NewTitle from '../extra/Title';
import analyticsStyles from "../styles/EpisodeAnalytics.module.css";

const Episodes = () => {
  const router = useRouter();
  const { seriesId, seriesName, seriesCreated, seriesEpisodes, type } = router.query;

  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");
  const [viewVideo, setViewVideo] = useState(null);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const { seriesEpisodeData, seriesCards, seriesSummary, isSeriesLoading } = useSelector(
    (state) => state.episodeAnalytics
  );
  const currency = useSelector((state) => state.setting.currency);

  useEffect(() => {
    dispatch(getSetting());
  }, [dispatch]);

  useEffect(() => {
    if (seriesId) {
      dispatch(getEpisodeAnalyticsBySeries({ startDate, endDate, seriesId, start: page, limit: size }));
    }
  }, [seriesId, startDate, endDate, page, size, dispatch]);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };

  const episodeTableColumns = [
    // This is no longer used for the Table component, but kept for logic reference if needed.
  ];

  const formattedDate = seriesCreated
    ? new Date(seriesCreated).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : "N/A";

  const EmptyChartState = () => (
    <div className={analyticsStyles.noDataContainer}>
      <BarChart3 className={analyticsStyles.noDataIcon} />
      <span className={analyticsStyles.noDataText}>
        No Data Available
      </span>
    </div>
  );

  return (
    <div className="userPage">
      <div className={analyticsStyles.wrapper}>
        <div className="dashboardHeader mb-3 !p-0">
          <div className="d-flex justify-content-between align-items-center w-100">

            <header>
              <h1 className={styles.seriesTitle}>{seriesName || "Series Analytics"}</h1>
              <div className='d-flex align-items-center gap-2'>
                <span className={styles.seriesMeta}>
                  {seriesEpisodes} episodes · Created on {formattedDate}
                </span>
              </div>
            </header>
          </div>
        </div>

        {/* ---------------- High-Level Highlights ---------------- */}
        <div className={analyticsStyles.highlightGrid}>
          {[
            {
              label: "Highest Revenue Episode",
              title: `Episode : ${seriesCards?.highestRevenueEpisode?.episodeNumber || "N/A"}`,
              meta: `${currency || "$"}${seriesCards?.highestRevenueEpisode?.totalRevenue || 0}`,
              icon: Award,
              color: "#16A34A",
              tooltip: ({ children }) => (
                <InfoTooltip
                  title="Highest Revenue Episode"
                  content={[
                    { label: "Description", description: "Episode generating maximum revenue from coins and VIP views within this series." },
                    { label: "Calculation", description: "MAX(each episode's total revenue)" }
                  ]}
                >
                  {children}
                </InfoTooltip>
              )
            },
            {
              label: "Best Engagement Episode",
              title: `Episode : ${seriesCards?.bestEngagementEpisode?.episodeNumber || "N/A"}`,
              meta: `${seriesCards?.bestEngagementEpisode?.engagementRate || 0}%`,
              icon: Zap,
              color: "#2563EB",
              tooltip: ({ children }) => (
                <InfoTooltip
                  title="Best Engagement Episode"
                  content={[
                    { label: "Description", description: "The episode with the highest audience completion rate, indicating the strongest viewer engagement among all episodes." },
                    { label: "Calculation", description: "MAX(each episode's completion rate)" }
                  ]}
                >
                  {children}
                </InfoTooltip>
              )
            },
            {
              label: "Best VIP Conversion",
              title: `Episode : ${seriesCards?.bestVipConversionEpisode?.episodeNumber || "N/A"}`,
              meta: `${currency || "$"}${seriesCards?.bestVipConversionEpisode?.vipRevenue || 0}`,
              icon: TrendingUp,
              color: "#8B5CF6",
              tooltip: ({ children }) => (
                <InfoTooltip
                  title="Best VIP Conversion"
                  content={[
                    { label: "Description", description: "Episode contributing the most to VIP subscription growth." },
                    { label: "Calculation", description: "MAX(each episode's VIP revenue)" }
                  ]}
                >
                  {children}
                </InfoTooltip>
              )
            }
          ].map((item, index) => (
            <div key={index} className={analyticsStyles.highlightCard}>
              <div className={analyticsStyles.highlightHeader}>
                <div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <p className={analyticsStyles.highlightLabel} style={{ marginBottom: 0 }}>{item.label}</p>
                  </div>
                  <p className={analyticsStyles.highlightTitle}>{item.title}</p>
                  <span className={analyticsStyles.highlightMeta}>{item.meta}</span>
                </div>

                <div
                  className={analyticsStyles.highlightIcon}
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

        {/* ---------------- Average Metrics ---------------- */}
        <div className={analyticsStyles.summaryGrid}>
          <KPICard
            label="Total Episodes"
            value={seriesSummary?.totalEpisodes || 0}
            icon={Play}
            iconColor="#DC2F5C"
            tooltip={({ children }) => (
              <InfoTooltip
                title="Total Episodes"
                content={[
                  { label: "Description", description: "Total number of episodes." },
                ]}
              >
                {children}
              </InfoTooltip>
            )}
          />
          <KPICard
            label="Avg Views per Episode"
            value={seriesSummary?.avgViewsPerEpisode || 0}
            icon={Eye}
            iconColor="#F97316"
            tooltip={({ children }) => (
              <InfoTooltip
                title="Avg Views / Episode"
                content={[
                  { label: "Description", description: "The average number of views received by each episode." },
                  { label: "Calculation", description: "SUM(Views of each episodes) / total episodes" }
                ]}
              >
                {children}
              </InfoTooltip>
            )}
          />
          <KPICard
            label="Avg Completion Rate"
            value={`${seriesSummary?.avgCompletionRate || 0}%`}
            icon={Zap}
            iconColor="#16A34A"
            tooltip={({ children }) => (
              <InfoTooltip
                title="Avg Completion Rate"
                content={[
                  { label: "Description", description: "Average percentage of an episode watched by viewers." },
                  { label: "Calculation", description: "SUM(completion rate of each episode) / total episodes" }
                ]}
              >
                {children}
              </InfoTooltip>
            )}
          />
          <KPICard
            label="Avg Revenue / Episode"
            value={`${currency || "$"}${seriesSummary?.avgRevenuePerEpisode || 0}`}
            icon={DollarSign}
            iconColor="#F59E0B"
            tooltip={({ children }) => (
              <InfoTooltip
                title="Avg Revenue / Episode"
                content={[
                  { label: "Description", description: "Average revenue generated by a single episode." },
                  { label: "Calculation", description: "SUM(total revenue of each episode) / total episodes" }
                ]}
              >
                {children}
              </InfoTooltip>
            )}
          />
        </div>

        {/* ---------------- Episode Table ---------------- */}
        <div className={analyticsStyles.tableContainer}>
          <div className={analyticsStyles.header}>
            <h3 className={analyticsStyles.title}>All Episodes</h3>
          </div>

          <div className={analyticsStyles.desktopView} style={{ display: 'block' }}>
            <table className={analyticsStyles.table}>
              <thead>
                <tr>
                  <th>NO</th>
                  <th>Episode</th>
                  <th>Thumbnail</th>
                  <th>Video</th>
                  <th>Access</th>
                  <th>Views</th>
                  <th>Watch Time</th>
                  <th>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      Completion
                      <InfoTooltip
                        title="Completion"
                        content={[
                          { label: "Description", description: "Average percentage of an episode watched by viewers." },
                          { label: "Calculation", description: "(Total watch time / Total duration) * 100 per view" }
                        ]}
                      >
                        <InfoIcon size={16} />
                      </InfoTooltip>
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      Coin Revenue
                      <InfoTooltip
                        content={[
                          { label: "Coin Revenue", description: "SUM(Paid coins used for the episode) × coinRate where coinRate = total money earned from coin purchases ÷ total coins purchased" },
                        ]}
                      />
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      VIP Revenue
                      <InfoTooltip
                        content={[
                          { label: "VIP Revenue", description: "Unique VIP views of the episode × vipViewValue  where vipViewValue = total VIP plan earnings ÷ total unique VIP viewers" },
                        ]}
                      />
                    </div>
                  </th>
                  <th>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      Total Revenue
                      <InfoTooltip
                        content={[
                          {
                            label: "Total Revenue",
                            description: (
                              <>
                                Paid Coin Revenue + VIP Revenue
                              </>
                            )
                          }
                        ]}
                      />
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {seriesEpisodeData && seriesEpisodeData.length > 0 ? (
                  seriesEpisodeData.map((episode, index) => (
                    <tr key={episode._id}>
                      <td className={analyticsStyles.blackColor}>
                        {(page - 1) * size + index + 1}
                      </td>
                      <td>
                        <div className={analyticsStyles.episodeCell}>
                          <div>
                            <p className={analyticsStyles.epTitle}>{episode.episodeName}</p>
                            <p className={analyticsStyles.series}>Episode {episode.episodeNumber}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <img
                          src={episode.videoImage || "/images/default-movie-poster.jpg"}
                          width={75}
                          height={100}
                          alt="Thumbnail"
                          style={{ objectFit: 'cover', borderRadius: '8px' }}
                          onError={(e) => { e.target.onerror = null; e.target.src = "/images/default-movie-poster.jpg"; }}
                        />
                      </td>
                      <td>
                        <div
                          className="position-relative d-inline-block cursor-pointer"
                          style={{ width: "75px", height: "100px", position: 'relative' }}
                          onClick={() => setViewVideo(episode)}
                        >
                          <img
                            src={episode.videoImage}
                            width={75}
                            height={100}
                            alt="Video Thumbnail"
                            style={{ objectFit: 'cover', borderRadius: '8px', filter: "brightness(0.8)" }}
                            onError={(e) => { e.target.onerror = null; e.target.src = "/images/default-movie-poster.jpg"; }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              transform: 'translate(-50%, -50%)',
                              background: 'rgba(255, 255, 255, 0.8)',
                              borderRadius: '50%',
                              padding: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <Play size={16} fill="black" stroke="black" />
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={
                            episode.accessType === "PAID"
                              ? analyticsStyles.badgePaid
                              : analyticsStyles.badgeFree
                          }
                        >
                          {episode.accessType}
                        </span>
                      </td>
                      <td className={analyticsStyles.blackColor}>
                        {(episode.views || 0).toLocaleString()}
                      </td>
                      <td className={analyticsStyles.blackColor}>{episode.watchTime}</td>
                      <td>
                        <div className={analyticsStyles.completionWrap}>
                          <div className={analyticsStyles.smallBar}>
                            <div
                              className={analyticsStyles.progress}
                              style={{
                                width: `${Math.min(
                                  Number(episode.completionRate) || 0,
                                  100
                                )}%`,
                              }}
                            />
                          </div>
                          <span className={analyticsStyles.blackColor}>{episode.completionRate || 0}%</span>
                        </div>
                      </td>
                      <td className={analyticsStyles.blackColor}>
                        {currency || "$"}
                        {(episode.coinRevenue || 0).toLocaleString()}
                      </td>
                      <td className={analyticsStyles.blackColor}>
                        {currency || "$"}
                        {(episode.vipRevenue || 0).toLocaleString()}
                      </td>
                      <td className={analyticsStyles.green}>
                        {currency || "$"}
                        {(episode.totalRevenue || 0).toLocaleString()}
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
              userTotal={seriesSummary?.totalEpisodes || 0}
              setPage={setPage}
              handleRowsPerPage={handleRowsPerPage}
              handlePageChange={handlePageChange}
            />
          </div>
        </div>

        <ViewEpisodeVideoDialogue
          viewVideo={viewVideo}
          setViewVideo={setViewVideo}
        />
      </div>
    </div>
  );
};

Episodes.getLayout = page => <RootLayout>{page}</RootLayout>;
export default Episodes;
