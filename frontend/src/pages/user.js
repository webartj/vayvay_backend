import moment from "moment";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import RootLayout from "../component/layout/Layout";
import UserDialogue from "../component/user/UserDialogue";
import CoinUpdateDialogue from "../component/user/CoinUpdateDialogue";
import Button from "../extra/Button";
import Pagination from "../extra/Pagination";
import Table from "../extra/Table";
import ToggleSwitch from "../extra/ToggleSwitch";
import { openDialog } from "../store/dialogueSlice";
import { blockUser, getAllUsers } from "../store/userSlice";

import { checkPermission } from "../util/permissionHelper";

import { IconEdit, IconHistory, IconSearch, IconEye, IconCoins } from "@tabler/icons-react";
import Searching from "../extra/Searching";
import { usePermission } from "../hooks/usePermission";

const UserTable = () => {
  const router = useRouter();
  const { can } = usePermission();


  const canEdit = can("User Management", "Edit");
  const canList = can("User Management", "List");

  const [multiButtonSelect, setMultiButtonSelect] = useState("User");
  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const { dialogueType } = useSelector((state) => state.dialogue);

  const { realUserData, totalRealUser, isFetched } = useSelector((state) => state.users);
  console.log("totalRealUser", totalRealUser)

  const defaultImage = "/images/defaultImage.png";

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };


  useEffect(() => {
    setData(realUserData);
  }, [realUserData]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers({ startDate, endDate, page, size, search }));
  }, [page, startDate, size, search]);

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };
  const handleRedirect = (id) => {
    router.push({
      pathname: "/viewProfile",
      query: { userId: id },
    });
  };
  const handleRedirectHistory = (id) => {
    router.push({
      pathname: "/viewProfileHistory",
      query: { userId: id },
    });
  };

  const handleIsActive = (row) => {

    dispatch(blockUser(row?._id));
  };

  const getPlanType = (isVip) => {
    const baseStyle = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "4px 10px",
      borderRadius: "6px",
      fontSize: "12px",
      fontWeight: 500,
    };

    if (isVip) {
      return {
        label: "Premium User",
        className: "badge",
        style: {
          ...baseStyle,
          background: "linear-gradient(to right, #F59E0B, #D97706)",
          color: "#ffffff",
        },
      };
    }

    return {
      label: "Standard User",
      className: "badge",
      style: {
        ...baseStyle,
        backgroundColor: "#E5E7EB",
        color: "#374151",
      },
    };
  };

  const ManageUserData = useMemo(() => {
    return [
      {
        Header: "No",
        body: "no",
        Cell: ({ index }) => (
          <span className="d-flex align-items-center justify-content-center">
            {(page - 1) * size + parseInt(index) + 1}
          </span>
        ),
      },

      {
        Header: "User Name",
        body: "userName",
        Cell: ({ row, index }) => (
          <div
            className="d-flex align-items-center justify-content-start"
          // style={{ cursor: "pointer" }}
          // onClick={() => handleRedirect(row?._id)}
          >
            <img
              src={
                row?.profilePic === ""
                  ? "/images/defaultImage.png"
                  : row?.profilePic
              }
              width="50px"
              height="50px"
              onError={(e) => {
                e.currentTarget.src = "/images/defaultImage.png";
              }}
            />
            <div className="text-capitalize cursorPointer text-nowrap d-flex flex-column justify-content-start"
              style={{ paddingLeft: "10px" }}>
              <span className="text-start">
                {row?.name || "-"}
              </span>
              <span className="text-start">
                {row?.uniqueId || "-"}
              </span>
            </div>

          </div >
        ),
      },
      {
        Header: "Login Type",
        body: "loginType",
        Cell: ({ row }) => {
          const loginType =
            row?.loginType === 1
              ? "MOBILE_NUMBER"
              : row?.loginType === 2
                ? "GOOGLE"
                : row?.loginType === 3
                  ? "QUICK"
                  : "APPLE";

          return (
            <span className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
              {loginType || "-"}
            </span>
          );
        },
      },
      {
        Header: "Unique Id",
        body: "unique id",
        Cell: ({ row }) => (
          <span className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
            {row?.uniqueId || "-"}
          </span>
        ),
      },
      {
        Header: "Coins",
        body: "coins",
        Cell: ({ row }) => (
          <div className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
            {row?.coin !== undefined && row?.coin !== null && (
              <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
            )}
            <span>{row?.coin ?? 0}</span>
          </div>
        ),
      },

      {
        Header: "Subscription Type",
        body: "subscriptionType",
        Cell: ({ row }) => {
          const plan = getPlanType(row?.isVip);

          return (
            <span className={plan.className} style={plan.style}>
              {plan.label}
            </span>
          );
        },
      },
      {
        Header: "Last Login",
        body: "lastLogin",
        Cell: ({ row }) => {
          const formattedDate = row?.lastLogin
            ? moment.utc(row.lastLogin).local().format("DD/MM/YYYY, hh:mm:ss A")
            : "-";

          return (
            <span className="cursorPointer d-flex align-items-center justify-content-center">
              {formattedDate}
            </span>
          );
        },
      },
      {
        Header: "Date",
        body: "date",
        Cell: ({ row }) => {
          const formattedDate = row?.date
            ? moment(new Date(row.date)).format("DD/MM/YYYY , hh:mm:ss")
            : "-";

          return (
            <span className="cursorPointer d-flex align-items-center justify-content-center">
              {formattedDate}
            </span>
          );
        },
      },
      ...(canEdit ? [
        {
          Header: "Block",
          body: "isActive",
          Cell: ({ row }) => (
            <ToggleSwitch
              value={row?.isBlock}
              onChange={() => handleIsActive(row)}
            />
          ),
        },
      ] : []),

      ...(canList || canEdit ? [
        {
          Header: "Action",
          body: "action",
          Cell: ({ row }) => (
            <div className="action-buttons">
              {canEdit && (
                <button className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: "manageUsers",
                        data: row,
                      }),
                    );
                  }}>
                  <IconEdit className="icon-style" />
                </button>
              )}

              {canList && (
                <button className="icon-btn"
                  onClick={() => handleRedirectHistory(row?._id)}
                >
                  <IconHistory className="icon-style" />
                </button>
              )}

              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: "coinUpdate",
                        data: row,
                      }),
                    );
                  }}
                >
                  <span style={{ fontSize: "13px", fontWeight: 500, color: "#666666" }}>
                    <IconCoins className="icon-style" />
                  </span>
                </button>
              )}
            </div>
          ),
        },
      ] : []),

    ];
  }, [page, size, canEdit]);
  const handleFilterData = (filteredData) => {
    if (typeof filteredData === "string") {
      setSearch(filteredData);
    } else {
      setData(filteredData);
    }
  };

  const handleSearch = (event) => {
    if (event?.key === "Enter") {
      event.preventDefault();
      const searchValue = search
        ? search.trim().toLowerCase()
        : event?.target?.value?.toLowerCase();
      if (searchValue) {
        dispatch(
          getAllUsers({
            startDate,
            endDate,
            page,
            size,
            search: searchValue,
          }),
        );
      } else {
        dispatch(
          getAllUsers({
            startDate,
            endDate,
            page,
            size,
            search: "All",
          }),
        );
      }
    }
  };
  return (
    <>
      {dialogueType === "manageUsers" && (
        <UserDialogue
          startDate={startDate}
          endDate={endDate}
          page={page}
          size={size}
        />
      )}
      {dialogueType === "coinUpdate" && (
        <CoinUpdateDialogue
          startDate={startDate}
          endDate={endDate}
          page={page}
          size={size}
          search={search}
        />
      )}

      <div className="userPage">
        <div className="user-table real-user mb-3">
          <div className="user-table-top">
            <div style={{ width: "100%" }}>
              <h5
                style={{
                  fontWeight: "600",
                  fontSize: "16px",
                  marginTop: "5px",
                  marginBottom: "4px",
                }}
              >
                User
              </h5>
            </div>

            {/* <div
              className="prime-input search-input-box searching-box m-0 undefined"
              style={{ width: "300px" }}
            >
              <input
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                placeholder="Search here..."
                className="form-input searchBarBorderr"
                onKeyPress={(e) => handleSearch(e)}
              />
            </div> */}

            {/* <div
              className="prime-input search-input-box searching-box m-0 undefined"
              style={{ width: "300px", position: "relative" }}
            >
              <IconSearch
                size={14}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#99a1af",
                  pointerEvents: "none",
                }}
              />
              <input
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                placeholder="Search By Name / Unique ID..."
                className="form-input searchBarBorderr"
                onKeyPress={(e) => handleSearch(e)}
                style={{
                  paddingLeft: "40px", // important for icon spacing
                  fontSize: "14px",
                  fontWeight: "300",
                }}
              />
            </div> */}
            <div className="mr-3">
              <Searching
                type="server"
                placeholder="Search By Name / Unique ID..."
                actionShow={false}
                serverSearching={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
              />
            </div>
          </div>
          {!isFetched ? (
            <div style={{ height: "200px" }} />
          ) : (
            <Table
              data={data}
              mapData={ManageUserData}
              serverPerPage={size}
              serverPage={page}
              type={"server"}
            />
          )}
          <Pagination
            type={"server"}
            activePage={page}
            rowsPerPage={size}
            userTotal={totalRealUser}
            setPage={setPage}
            handleRowsPerPage={handleRowsPerPage}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};
UserTable.getLayout = function getLayout(page) {
  return <RootLayout>{page}</RootLayout>;
};
export default UserTable;
