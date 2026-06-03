import { useDispatch, useSelector } from "react-redux";
import RootLayout from "../component/layout/Layout";
import Button from "../extra/Button";
import Pagination from "../extra/Pagination";
import Table from "../extra/Table";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import {
  deleteFilm,
  filmListActive,
  filmListBanner,
  filmListTrending,
  getFilmList,
} from "../store/filmListSlice";
import femalImage from "../assets/images/8.jpg";
import moment from "moment";
import ToggleSwitch from "../extra/ToggleSwitch";
import { toast } from "react-toastify";
import EditIcon from "../assets/icons/EditBtn.svg";
import TrashIcon from "../assets/icons/trashIcon.svg";
import Image from "next/image";
import { openDialog } from "../store/dialogueSlice";
import FilmListDialogue from "../component/filmList/FilmListDialogue";
import { useRouter } from "next/router";
import { CiVideoOn } from "react-icons/ci";
import EpisodeListDialogue from "../component/episodeList/EpisodeListDialogue";
import { MdOutlineCreateNewFolder } from "react-icons/md";
import Male from "../assets/images/placeHolder.png";
import { warning, warningForText } from "../util/Alert";
import { getSetting } from "../store/settingSlice";
import defaultMoviePoster from "../assets/images/default-movie-poster.jpg";
import { setToast } from "../util/toastServices";
import { usePermission } from "../hooks/usePermission";
import Searching from "../extra/Searching";

import {
  IconEdit,
  IconEye,
  IconTrash,
  IconVideoPlus,
} from "@tabler/icons-react";
import { ClickAwayListener, IconButton, styled, Tooltip, tooltipClasses } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#fff",
    color: "#1f1f1f",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
    fontSize: "13px",
    borderRadius: "8px",
    padding: "12px 14px",
    maxWidth: 350,
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#fff",
  },
}));

const filmList = () => {
  const router = useRouter();

  const dispatch = useDispatch();
  const { dialogueType } = useSelector((state) => state.dialogue);

  const [page, setPage] = useState(1);
  const [imageError, setImageError] = useState(false);
  const [size, setSize] = useState(20);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const { filmsList, totalUser, isFetched } = useSelector((state) => state.filmsList);


  const { can } = usePermission();
  const canCreate = can("Film List", "Create");
  const canEdit = can("Film List", "Edit");
  const canDelete = can("Film List", "Delete");


  useEffect(() => {
    dispatch(getSetting());
  }, [dispatch]);


  useEffect(() => {
    dispatch(getFilmList({ page, size, search }));
  }, [dispatch, page, size, search]);

  useEffect(() => {
    setData(filmsList);
  }, [filmsList]);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };
  const [expandedRows, setExpandedRows] = useState({});

  const handleToggleDescription = (index) => {
    setExpandedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  const handleIsActive = (row) => {

    dispatch(filmListActive(row?._id)).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message);
        dispatch(getFilmList({ page, size, search }));
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };
  const handleIsBanner = (row) => {

    dispatch(filmListBanner(row?._id)).then((res) => {
      if (res?.payload?.status) {
        if (res?.payload?.data?.isAutoAnimateBanner) {
          toast.success("Banner enabled successfully.");
        } else {
          toast.success("Banner disabled successfully.");
        }
        dispatch(getFilmList({ page, size, search }));
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };
  const handleIsTrending = (row) => {

    dispatch(filmListTrending(row?._id)).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message);
        dispatch(getFilmList({ page, size, search }));
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };
  const handleRedirect = (id) => {
    router.push({
      pathname: "/ViewShortVideo",
      query: { movieSeriesId: id },
    });
  };

  const handleDeleteFilm = (row) => {

    const data = warningForText("Deleting this movie will also delete all associated episodes.");
    data.then((res) => {
      if (res) {
        dispatch(deleteFilm(row?._id)).then((res) => {
          if (res?.payload.status) {
            setToast("success", res?.payload.message);
          } else {
            setToast("error", res?.payload.message);
          }
          setTimeout(() => {
            dispatch(getFilmList({ page, size, search }));
          }, 1000);
        });
      }
    });
  };

  const handleRedirectDramaList = () => {
    // Next.js use kar rahe ho to:
    router.push("/dramalist");
  };

  const filmListTable = [
    {
      Header: "NO",
      body: "no",
      Cell: ({ index }) => (
        <span className="  text-nowrap">
          {(page - 1) * size + parseInt(index) + 1}
        </span>
      ),
    },
    {
      Header: "Image",
      body: "images",
      Cell: ({ row }) => {
        const [imageError, setImageError] = useState(false);

        return (
          <>
            <img
              src={row?.thumbnail}
              width={75}
              height={100}
              alt="Thumbnail"
              style={{ backgroundColor: '#e1e1e1', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = '/images/defaultImageGlobal.png';
              }}
            />
          </>
        );
      },
    },
    {
      Header: "Category",
      body: "category",
      Cell: ({ row, index }) => (
        <span
          className="text-capitalize   cursorPointer text-nowrap"
          style={{ paddingLeft: "10px" }}
        >
          {row?.category || "-"}
        </span>
      ),
    },
    {
      Header: "Name",
      body: "Name",
      Cell: ({ row, index }) => (
        <span
          className="text-capitalize   cursorPointer"
          style={{ paddingLeft: "10px", width: '150px', display: 'inline-block', whiteSpace: 'wrap', }}
        >
          {row?.name || "-"}
        </span>
      ),
    },

    {
      Header: "Description",
      body: "description",
      Cell: ({ row }) => {

        return (
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              className="text-capitalize cursorPointer"
              style={{
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                lineClamp: 3,
                WebkitLineClamp: 3,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "normal",
                width: "180px",
              }}
            >
              {row?.description || "-"}
            </span>
            <LightTooltip
              title={
                <div>
                  <h6 style={{ margin: "0 0 8px 0", fontWeight: "600", fontSize: '15px' }}>Description</h6>
                  <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.4", color: '#2f2b3db3' }}>{row?.description || "-"}</p>
                </div>
              }
              arrow
              placement="top"
            >
              <IconButton size="small">
                <InfoOutlinedIcon fontSize="small" color="action" />
              </IconButton>
            </LightTooltip>
          </div >
        );
      },
    },
    {
      Header: "Date",
      body: "date",
      Cell: ({ row }) => (
        <span className="text-capitalize text-nowrap cursorPointer">
          {moment(row?.releaseDate).format("DD/MM/YYYY , hh:mm A") || "-"}
        </span>
      ),
    },
    {
      Header: "Total Episodes",
      body: "plan",
      Cell: ({ row }) => (
        <span className="text-lowercase cursorPointer">
          {row?.totalShortVideos === 0 ? 0 : row?.totalShortVideos || "-"}
        </span>
      ),
    },
    {
      Header: "Free Episodes Available",
      body: "maxAdsForFreeView",
      Cell: ({ row }) => (
        <span className="text-lowercase cursorPointer">
          {row?.maxAdsForFreeView || "-"}
        </span>
      ),
    },
    ...(canEdit ? [
      {
        Header: "Banner",
        body: "isBanner",
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isAutoAnimateBanner}
            onChange={() => handleIsBanner(row)}
          />
        ),
      },
    ] : []),

    ...(canEdit ? [
      {
        Header: "Trending",
        body: "isTrending",
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isTrending}
            onChange={() => handleIsTrending(row)}
          />
        ),
      },
    ] : []),

    ...(canEdit ? [
      {
        Header: "Active",
        body: "isActive",
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isActive}
            onChange={() => handleIsActive(row)}
          />
        ),
      },
    ] : []),

    ...(canEdit ? [
      {
        Header: "Add Episode",
        body: "episode",
        Cell: ({ row }) => (
          <div className="action-buttons">
            <button
              className="icon-btn"
              onClick={() => {
                dispatch(openDialog({ type: "episodeList", data: row }));
              }}
            >
              <IconVideoPlus style={{ width: '21px', height: '21px', color: '#666666' }} />
            </button>
          </div>

        ),
      },

    ] : []),

    {
      Header: "View Episodes",
      body: "episodes",
      Cell: ({ row }) => (
        <div className="action-buttons">
          {/* <CiVideoOn
            onClick={() => handleRedirect(row?._id)}
            size={25}
            color="#e83a57"
            style={{ cursor: "pointer" }}
          /> */}
          <button
            className="icon-btn"
            onClick={() => handleRedirect(row?._id)}
          >
            <IconEye style={{ width: '21px', height: '21px', color: '#666666' }} />
          </button>
        </div>
      ),
    },
    ...(canEdit || canDelete
      ? [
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
                        type: "filmList",
                        data: row,
                      }),
                    );
                  }}
                >
                  <IconEdit className="icon-style" />
                </button>
              )}
              {canDelete && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    handleDeleteFilm(row);
                  }}
                >
                  <IconTrash className="icon-style" />
                </button>
              )}
            </div>
          ),
        },
      ]
      : []),

  ];
  return (
    <>
      {dialogueType === "filmList" && (
        <FilmListDialogue page={page} size={size} search={search} />
      )}
      {dialogueType == "episodeList" && (
        <EpisodeListDialogue page={page} size={size} search={search} />
      )}
      {/* <div className="userPage">
                <div className="dashboardHeader primeHeader mb-3 p-0">
                    <NewTitle
                        titleShow={true}
                    // labelData={["User", "Fake User"]}
                    />

                </div>
            </div> */}

      <div className="userPage">
        <div>
          <div className=" user-table real-user mb-3">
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
                  Film List
                </h5>
              </div>
              <div className="col-10 d-flex justify-content-end align-items-center gap-2">
                <div className="mr-3">
                  <Searching
                    type="server"
                    placeholder="Search by name or category..."
                    actionShow={false}
                    serverSearching={(val) => {
                      setSearch(val || "");
                      setPage(1);
                    }}
                  />
                </div>
                <div className="">
                  <div className="new-fake-btn d-flex gap-2 p-2">
                    {canCreate && (
                      <Button
                        btnIcon={<AddIcon />}
                        btnName={"New"}
                        onClick={() => {
                          dispatch(openDialog({ type: "filmList" }));
                        }}
                      />
                    )}
                  </div>

                </div>
              </div>
            </div>
            {!isFetched ? (
              <div style={{ height: "200px" }} />
            ) : (
              <Table
                data={data}
                mapData={filmListTable}
                serverPerPage={size}
                serverPage={page}
                // handleSelectAll={handleSelectAll}
                // selectAllChecked={selectAllChecked}
                type={"server"}
              />
            )}
            <Pagination
              type={"server"}
              activePage={page}
              rowsPerPage={size}
              userTotal={totalUser}
              setPage={setPage}
              handleRowsPerPage={handleRowsPerPage}
              handlePageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default filmList;
filmList.getLayout = function getLayout(page) {
  return <RootLayout>{page}</RootLayout>;
};
