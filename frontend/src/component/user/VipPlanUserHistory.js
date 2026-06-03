import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NewTitle from "../../extra/Title";
import Table from "../../extra/Table";
import Pagination from "../../extra/Pagination";
import moment from "moment";
import { getAllVipPlan, getUserWiseVipPlan } from "../../store/vipPlanSlice";
import { useRouter } from "next/router";
import { getSetting } from "../../store/settingSlice";
import Searching from "../../extra/Searching";

const VipPlanUserHistory = ({ startDate, endDate }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  const currency = useSelector((state) => state.setting.currency);

  const { query } = useRouter();
  const userId = query.userId;
  const [size, setSize] = useState(20);
  const { userVipPlan, isFetched } = useSelector((state) => state.vipPlan);

  useEffect(() => {
    setData(userVipPlan);
  }, [userVipPlan]);

  useEffect(() => {
    if (userId) {
      dispatch(getUserWiseVipPlan({ startDate, endDate, page, size, userId, search }));
    }
  }, [startDate, page, userId, size, search]);

  useEffect(() => {
    dispatch(getSetting());
  }, []);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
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
      Header: "Name",
      body: "name",
      Cell: ({ row }) => (
        <div className="d-flex flex-column">
          <span className="  text-nowrap">
            {row?.name || "-"}
          </span>
          <span className="  text-nowrap">
            {row?.userUniqueId || "-"}
          </span>
        </div>
      )
    },
    {
      Header: "Transaction Id",
      body: "uniqueId",
      Cell: ({ row }) => (
        <span className="  text-nowrap">{row?.uniqueId || "-"}</span>
      ),
    },



    {
      Header: "Payment Gateway",
      body: "paymentGateway",
      Cell: ({ row }) => (
        <span className="  text-nowrap">{row?.paymentGateway || "-"}</span>
      ),
    },
    {
      Header: `Price (${currency || "$"})`,
      body: "price",
      Cell: ({ row }) => <span className="  text-nowrap">{row?.price} {currency || "$"}</span>,
    },
    {
      Header: `Offer Price (${currency || "$"})`,
      body: "offerPrice",
      Cell: ({ row }) => (
        <span className="  text-nowrap">{row?.offerPrice} {currency || "$"}</span>
      ),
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
              VIP Plan History
            </h5>
            <div className="mr-3">
              <Searching
                type="server"
                placeholder="Search by User , Username . . ."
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
              mapData={coinPlanTable}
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
            // userTotal={totalUser}
            setPage={setPage}
            handleRowsPerPage={handleRowsPerPage}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};
export default VipPlanUserHistory;
