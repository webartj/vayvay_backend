import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCoinPlan } from "../../store/coinPlanSlice";
import NewTitle from "../../extra/Title";
import Table from "../../extra/Table";
import Pagination from "../../extra/Pagination";
import moment from "moment";
import { useRouter } from "next/router";
import { getSetting } from "../../store/settingSlice";
import Button from "../../extra/Button";
import { fetchCoinAndVipHistory } from "../../store/coinPlanSlice";
import { usePermission } from "../../hooks/usePermission";
import Searching from "../../extra/Searching";

const CoinPlanHistoryPage = ({ type }) => {
  const { can } = usePermission();
  const canList = can("Order History", "List");
  const dispatch = useDispatch();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("All");
  const [endDate, setEndDate] = useState("All");
  const [paymentGateway, setPaymentGateway] = useState("");
  const { allCoinPlan, totalEarnings, total, coinAndVipHistory, isFetched } = useSelector(
    (state) => state.coinPlan,
  );
  const { setting } = useSelector((state) => state.setting);
  const currency = useSelector((state) => state.setting.currency);

  useEffect(() => {
    if (type === "All") {
      setData(coinAndVipHistory);
    } else {
      setData(allCoinPlan);
    }
  }, [allCoinPlan, coinAndVipHistory, type]);

  useEffect(() => {
    if (canList) {
      if (type === "All") {
        dispatch(
          fetchCoinAndVipHistory({ startDate, endDate, page, size, search, paymentGateway }),
        );
      } else {
        dispatch(getAllCoinPlan({ startDate, endDate, page, size, search, paymentGateway }));
      }
    }
  }, [startDate, page, size, type, search, canList, paymentGateway]);

  useEffect(() => {
    if (canList) dispatch(getSetting());
  }, [canList]);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };
  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("coinPlanHistory");
    }
  }, []);

  const handleOpen = async (row) => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("coinPlanHistory", JSON.stringify(row));
      await router.prefetch("/coinPlanHistory");
      router.push(`/coinPlanHistory`);
    }
  };

  const getPlanType = (planType) => {
    const baseStyle = {
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 10px",
      borderRadius: "6px",
      fontSize: "12px",
      fontWeight: 500,
    };

    switch (planType) {
      case 5:
        return {
          label: "Coin Plan",
          className: "badge",
          style: {
            ...baseStyle,
            background: "linear-gradient(to right, #7dafffff, #5977b9ff)",
            color: "#ffffff",
          },
        };

      case 8:
        return {
          label: "VIP Plan",
          className: "badge",
          style: {
            ...baseStyle,
            background: "linear-gradient(to right, #F59E0B, #D97706)",
            color: "#ffffff",
          },
        };

      default:
        return {
          label: "Unknown",
          className: "badge",
          style: {
            ...baseStyle,
            backgroundColor: "#F3F4F6",
            color: "#6B7280",
          },
        };
    }
  };

  const coinPlanTable = [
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
      Header: "User",
      body: "name",
      Cell: ({ row }) => (
        <div className="d-flex align-items-center gap-4">
          <img
            src={row?.profilePic || "/images/defaultImage.png"}
            alt=""
            className="mr-2"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
            onError={(e) => {
              e.target.src = "/images/defaultImage.png";
            }}
          />
          <div className="d-flex flex-column justify-content-center ml-2">
            <span
              className="text-nowrap fw-bold text-start"
              style={{ color: "#333" }}
            >
              {row?.name || "-"}
            </span>
            {/* <span
              className="text-nowrap text-secondary text-start"
              style={{ fontSize: "12px" }}
            >
              {row?.username || "-"}
            </span> */}
            <span
              className="text-nowrap text-secondary text-start"
              style={{ fontSize: "12px" }}
            >
              {row?.userUniqueId || "-"}
            </span>
          </div>
        </div>
      ),
    },

    ...(type === "All"
      ? [
        {
          Header: "Plan Type",
          body: "type",
          Cell: ({ row }) => {
            const plan = getPlanType(row?.type);
            return (
              <span className={plan.className} style={plan.style}>
                {plan.label}
              </span>
            );
          },
        },
      ]
      : []),

    {
      Header: "Transaction Id",
      body: "transactionId",
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.uniqueId || "-"}</span>
      ),
    },
    {
      Header: "Payment Gateway",
      body: "paymentGateway",
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.paymentGateway || "-"}</span>
      ),
    },
    ...(type !== "All"
      ? [
        {
          Header: `Coin`,
          body: "coins",
          Cell: ({ row }) => (
            <div className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
              <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
              <span>{row?.coin ?? 0}</span>
            </div>
          ),
        },
      ]
      : []),
    {
      Header: `Price (${currency || "$"})`,
      body: "price",
      Cell: ({ row }) => {
        const price = Number(row?.price) || 0;
        const offerPrice = Number(row?.offerPrice) || 0;

        const showPrice = offerPrice > 0 ? offerPrice : price;

        return (
          <span className="text-nowrap">
            {`${showPrice} ${currency || "$"}`}
          </span>
        );
      },
    },

    // {
    //   Header: `Offer Price (${currency || "$"})`,
    //   body: "offerPrice",
    //   Cell: ({ row }) => (
    //     <span className="text-nowrap">{`${currency || "$"}${row?.offerPrice}`}</span>
    //   ),
    // },

    {
      Header: "Date",
      body: "date",
      Cell: ({ row }) => (
        <span className="text-nowrap">
          {row?.date ? moment(row?.date).format("DD/MM/YYYY, hh:mm A") : "-"}
        </span>
      ),
    },
  ];
  return (
    <>
      <div className="user-table real-user mb-3">
        <div className="align-items-center d-flex justify-content-between user-table-top">
          <h5
            style={{
              fontWeight: "600",
              fontSize: "16px",
              marginBottom: "5px",
              marginTop: "5px",
            }}
          >
            {type === "All" ? "All Plan History" : "Coin Plan History"}
          </h5>

          <div className="d-flex align-items-center">
           
            <div style={{marginRight:"10px"}}>
              <select
                className="form-select text-capitalize"
                value={paymentGateway}
                style={{
                  width: "220px",
                  padding: "5px 15px",
                  borderRadius: "8px",
                  border: "1px solid #ced4da",
                  cursor: "pointer",
                }}
                onChange={(e) => {
                  setPaymentGateway(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All</option>
                <option value="In App Purchase">In-App Purchase</option>
                <option value="RazorPay">Razorpay</option>
                <option value="Stripe">Stripe</option>
                <option value="FlutterWave">Flutterwave</option>
                <option value="PayPal">PayPal</option>
                <option value="PayStack">Paystack</option>
                <option value="CashFree">Cashfree</option>
              </select>
            </div>

             <div className="">
              <Searching
                type="server"
                placeholder="Search by User, Username . . ."
                actionShow={false}
                serverSearching={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
              />
            </div>
          </div>
        </div>

        {/* ✅ Table inside same wrapper */}
        {!isFetched ? (
          <div style={{ height: "200px" }} />
        ) : (
          <Table
            data={data}
            mapData={coinPlanTable}
            serverPerPage={size}
            serverPage={page}
            type="server"
          />
        )}

        {/* ✅ Pagination inside same wrapper */}
        <Pagination
          type="server"
          activePage={page}
          rowsPerPage={size}
          userTotal={total}
          setPage={setPage}
          handleRowsPerPage={handleRowsPerPage}
          handlePageChange={handlePageChange}
        />
      </div>
    </>
  );
};
export default CoinPlanHistoryPage;
