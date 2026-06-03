import { useEffect, useMemo, useState } from "react";
import RootLayout from "../component/layout/Layout";
import Button from "../extra/Button";
import Table from "../extra/Table";
import Pagination from "../extra/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { getEpisodeList } from "../store/episodeListSlice";
import { openDialog } from "../store/dialogueSlice";
import VideoDialogue from "../component/filmVideo/VideoDialogue";
import Male from "../assets/images/placeHolder.png";
import moment from "moment";
import { CiLock, CiUnlock } from "react-icons/ci";
import EpisodeListDialogue from "../component/episodeList/EpisodeListDialogue";
import EditIcon from "../assets/icons/EditBtn.svg";
import TrashIcon from "../assets/icons/trashIcon.svg";
import Image from "next/image";
import { warning } from "../util/Alert";
import defaultPsoter from "@/assets/images/default-movie-poster.jpg";
import { deleteShortVideo } from "../store/filmListSlice";
import {
  IconEdit,
  IconEye,
  IconEyePause,
  IconLockFilled,
  IconLockOpen,
  IconPlayerPlayFilled,
  IconTrash,
  IconVideoOff,
} from "@tabler/icons-react";
import ViewEpisodeVideoDialogue from '../component/episodeList/ViewEpisodeVideoDialogue'
import { usePermission } from "../hooks/usePermission";

const convertMilliseconds = (ms) => {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor(ms / (1000 * 60 * 60));

  let result = [];
  if (hours > 0) result.push(`${hours}h`);
  if (minutes > 0) result.push(`${minutes}m`);
  if (seconds > 0) result.push(`${seconds}s`);

  return result.length > 0 ? result.join(" ") : "0s";
};

const episodeList = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [data, setData] = useState([]);
  const [viewVideo, setViewVideo] = useState(null);

  const { dialogueType } = useSelector((state) => state.dialogue);
  const { episodeList, totalUser, isFetched } = useSelector((state) => state.episodeList);


  const { can } = usePermission();

  const canEdit = can("Episode List", "Edit");
  const canDelete = can("Episode List", "Delete");

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };
  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };
  useEffect(() => {
    setData(episodeList);
  }, [episodeList]);
  useEffect(() => {
    dispatch(getEpisodeList({ page, size }));
  }, [page, size]);

  const handleDeleteShortVideo = (video) => {

    const data = warning();
    const payload = {
      shortVideoId: video?._id,
      movieSeriesId: video?.movieSeries._id,
      start: page,
      limit: size,
    };
    data
      .then((res) => {
        if (res) {
          dispatch(deleteShortVideo(payload)).then(() => {
            dispatch(getEpisodeList({ page, size }));
          });
        }
      })
      .catch((err) => console.log(err));
  };

  const EpisodeListTable = useMemo(
    () => [
      {
        Header: "No",
        body: "no",
        Cell: ({ index }) => (
          <span className="  text-nowrap">
            {(page - 1) * size + parseInt(index) + 1}
          </span>
        ),
      },

      {
        Header: "Thumbnail",
        body: "image",
        Cell: ({ row }) => {
          const [imageError, setImageError] = useState(false);
          return (
            <>
              {imageError ? (
                <img
                  src={`/images/defaultImageGlobal.png`} // Fallback image path
                  width={75}
                  height={100}
                  alt="Fallback Image"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <img
                  src={row?.videoImage}
                  width={75}
                  height={100}
                  alt="Thumbnail"
                  onError={() => setImageError(true)} // Set error state
                />
              )}
            </>
          );
        },
      },
      {
        Header: "Video",
        body: "video",
        Cell: ({ row }) => {
          const [imageError, setImageError] = useState(false);
          return (
            <div
              className="position-relative d-inline-block cursor-pointer"
              style={{ width: "75px", height: "100px" }}
              onClick={() => setViewVideo(row)}
            >
              {imageError ? (
                <img
                  src={`/images/defaultImageGlobal.png`}
                  width={75}
                  height={100}
                  alt="Fallback Image"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <img
                  src={row?.videoImage}
                  width={75}
                  height={100}
                  alt="Thumbnail"
                  onError={() => setImageError(true)}
                  style={{ filter: "opacity(1px)" }} // ✅ works with Bootstrap
                />
              )}

              {/* Play Icon Overlay */}
              <div
                className="position-absolute rounded-1 top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                style={{
                  background: "rgba(0, 0, 0, 0.4)", // semi-transparent dark overlay
                }}
              >
                <IconPlayerPlayFilled size={28} color="#e83a57" style={{ background: '#fff', borderRadius: '50%', padding: '5px' }} />
              </div>
            </div>
          );
        },
      },

      // {
      //     Header: "Category",
      //     body: "category",
      //     Cell: ({ row }) => (
      //         <div className="userTableImage">
      //             <span>{row?.category?.name}</span>
      //         </div>
      //     )
      // },
      {
        Header: "Movie Series",
        body: "movieSeries",
        Cell: ({ row }) => (
          <div className="userTableImage">
            <span>{row?.movieSeries?.name}</span>
          </div>
        ),
      },
      {
        Header: "Episode Number",
        body: "episode number",
        Cell: ({ row }) => (
          <div className="userTableImage">
            <span>{row?.episodeNumber}</span>
          </div>
        ),
      },
      {
        Header: "Duration (seconds)",
        body: "Duration",
        Cell: ({ row }) => (
          <div className="userTableImage">
            <span>{row?.duration}</span>
          </div>
        ),
      },
      {
        Header: "Lock Status",
        body: "isLocked",
        Cell: ({ row }) => (
          <div className="userTableImage">
            <span>
              {row?.isLocked ? (
                <IconLockFilled className="text-danger" />
              ) : (
                <IconLockOpen className="text-success" />
              )}
            </span>
          </div>
        ),
      },
      {
        Header: "Coins",
        body: "coins",
        Cell: ({ row }) => (
          <div className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
            <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
            <span>{row?.coin ?? 0}</span>
          </div>
        ),
      },

      {
        Header: "Created At",
        Cell: ({ row, index }) => (
          <div className="userProfile">
            <span>{moment(row?.releaseDate).format("DD/MM/YYYY , hh:mm A")}</span>
          </div>
        ),
      },
      ...(canEdit || canDelete ? [
        {
          Header: "Action",
          body: "action",
          Cell: ({ row }) => (
            <div className="action-buttons">
              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: "episodeList",
                        data: row,
                      })
                    );
                  }}
                >
                  <IconEdit className="icon-style" />
                </button>
              )}
              {canDelete && (
                <button
                  className="icon-btn"
                  onClick={() => handleDeleteShortVideo(row)}
                >
                  <IconTrash className="icon-style" />
                </button>
              )}
            </div>
          ),
        },
      ] : []),

    ],
    [data, canEdit, canDelete]
  );

  return (
    <>
      {/* {dialogueType == "viewVideo" && <VideoDialogue />} */}
      {dialogueType == "episodeList" && (
        <EpisodeListDialogue page={page} size={size} />
      )}
      {/* <div className="userPage">
                <div className="dashboardHeader primeHeader mb-3 p-0">
                    <NewTitle
                    />

                </div>
            </div> */}
      <div className="userPage">
        <div>
          <div className="user-table real-user mb-3">
            <div className="user-table-top">
              <div style={{ width: "100%" }}>
                <h5
                  style={{
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#111827",
                    marginTop: "5px",
                    marginBottom: "4px",
                  }}
                >
                  Episode List
                </h5>
              </div>
              <div
                className="col-6 d-flex justify-content-end"
              // style={{ paddingRight: "20px", paddingTop: "20px" }}
              >
                <div className="ms-auto">
                  {/* <div className="new-fake-btn d-flex ">
                                    <Button
                                        btnIcon={<AddIcon />}
                                        btnName={"New"}
                                        onClick={() => {
                                            // 
                                            dispatch(openDialog({ type: "episodeList" }));
                                        }}
                                    />
                                </div> */}
                </div>
              </div>
            </div>
            {!isFetched ? (
              <div style={{ height: "200px" }} />
            ) : (
              <Table
                data={data}
                mapData={EpisodeListTable}
                serverPerPage={size}
                serverPage={page}
                // handleSelectAll={handleSelectAll}
                // selectAllChecked={selectAllChecked}
                type={"server"}
              />
            )}
            <Pagination
              type={"client"}
              activePage={page}
              rowsPerPage={size}
              userTotal={totalUser}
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
    </>
  );
};
export default episodeList;
episodeList.getLayout = function getLayout(page) {
  return <RootLayout>{page}</RootLayout>;
};
