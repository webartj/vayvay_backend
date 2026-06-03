import { use, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserCoinHistory } from "../../store/userSlice";
import { useRouter } from "next/router";
import Table from "../../extra/Table";
import moment from "moment";
import Pagination from "../../extra/Pagination";
import Searching from "../../extra/Searching";

const CoinHistory = ({ startDate, endDate }) => {
  const { query } = useRouter();
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const dispatch = useDispatch();

  const userId = query.userId;
  const { coinHistory, isFetched } = useSelector((state) => state.users);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  useEffect(() => {
    setData(coinHistory);
  }, [coinHistory]);
  useEffect(() => {
    if (userId) {
      dispatch(getUserCoinHistory({ startDate, endDate, userId, search }));
    }
  }, [userId, startDate, search]);

  const getTypeBadge = (type) => {
    const baseStyle = {
      display: "inline-flex",
      alignItems: "center",
      padding: "6px 14px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: 600,
      textTransform: "capitalize",
    };

    const typeMap = {
      1: {
        label: "Daily Check In Reward",
        bg: "linear-gradient(to right, #16A34A, #15803D)",
      },
      2: {
        label: "Ad View Reward",
        bg: "linear-gradient(to right, #D97706, #B45309)",
      },
      3: {
        label: "Login Reward",
        bg: "linear-gradient(to right, #FB923C, #EA580C)",
      },
      4: {
        label: "Referral Reward",
        bg: "linear-gradient(to right, #2563EB, #1D4ED8)",
      },
      5: {
        label: "Coin Plan Subscription",
        bg: "linear-gradient(to right, #9483b9ff, #7643c7ff)",
      },
      6: {
        label: "Unlock Video",
        bg: "linear-gradient(to right, #DC2626, #B91C1C)",
      },
      7: {
        label: "Auto Unlock Video",
        bg: "linear-gradient(to right, #0284C7, #0369A1)",
      },
      8: {
        label: "Video View Coin Deduct",
        bg: "linear-gradient(to right, #6B7280, #4B5563)",
      },
      // ✅ NEW TYPES ADDED
      9: {
        label: "Admin Coin Added",
        bg: "linear-gradient(to right, #059669, #047857)", // green tone
      },
      10: {
        label: "Admin Coin Deducted",
        bg: "linear-gradient(to right, #DC2626, #991B1B)", // red tone
      },

    };

    const current = typeMap[type];

    return {
      label: current?.label || "N/A",
      className: "badge",
      style: {
        ...baseStyle,
        background: current?.bg || "#E5E7EB",
        color: "#ffffff",
      },
    };
  };

  const coinHistoryTable = [
    {
      Header: "No",
      Cell: ({ index }) => <span>{page * parseInt(index) + 1}</span>,
    },
    {
      Header: "UniqueId",
      Cell: ({ row, index }) => (
        <div className="userProfile">
          <span>{row?.uniqueId}</span>
        </div>
      ),
    },
    {
      Header: "Coin",
      Cell: ({ row }) => {
        const isDeductType = [6, 8, 10]; // Unlock Video, Video Deduct, Admin Deduct
    
        return (
          <div className="userProfile d-flex align-items-center justify-content-center gap-1">
            <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
            <span style={{ color: isDeductType.includes(row?.type) ? "#D62828" : "black" }}>
              {isDeductType.includes(row?.type) ? `-${row?.coin}` : `${row?.coin}`}
            </span>
          </div>
        );
      },
    },
    {
      Header: "Type",
      Cell: ({ row }) => {
        const badge = getTypeBadge(row?.type);

        return (
          <span className={badge.className} style={badge.style}>
            {badge.label}
          </span>
        );
      },
    },
    {
      Header: "Date",
      body: "date",
      Cell: ({ row }) => {
        const formattedDate = row?.date
          ? moment(new Date(row.date)).format("DD/MM/YYYY , hh:mm:ss A")
          : "-";

        return (
          <span className="cursorPointer">
            {formattedDate}
          </span>
        );
      },
    },
  ];

  return (
    <>
      <div>
        <div className="user-table real-user mb-3">
          <div className="user-table-top">
            <h5
              style={{
                fontWeight: "600",
                fontSize: "16px",
                marginBottom: "5px",
                marginTop: "5px",
              }}
            >
              Coin History Table
            </h5>
            <div className="mr-3">
              <Searching
                type="server"
                placeholder="Search By Name / Unique ID . . ."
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
              mapData={coinHistoryTable}
              data={data}
              PerPage={size}
              Page={page}
              type={"client"}
            />
          )}
          <Pagination
            type={"server"}
            activePage={page}
            rowsPerPage={size}
            // userTotal={totalUser}
            setPage={setPage}
          // handleRowsPerPage={handleRowsPerPage}
          // handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};
export default CoinHistory;
