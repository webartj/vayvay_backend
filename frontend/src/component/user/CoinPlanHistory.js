import { useEffect, useState } from "react";
import NewTitle from "../../extra/Title"
import CoinPlanHistoryPage from "../coinPlan/CoinPlanHistoryPage";
import Table from "../../extra/Table";
import Pagination from "../../extra/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { getUserWiseCoinPlan } from "../../store/coinPlanSlice";
import { useRouter } from "next/router";
import moment from "moment";
import { getSetting } from "../../store/settingSlice";
import Searching from "../../extra/Searching";
const CoinPlanHistory = ({ startDate, endDate }) => {
    const [multiButtonSelect, setMultiButtonSelect] = useState("Coin Plan");
    const [page, setPage] = useState(1);
    const [data, setData] = useState([])
    const [search, setSearch] = useState("");
    const [size, setSize] = useState(20);
    const { query } = useRouter();
    const userId = query.userId;
    const dispatch = useDispatch();
    const handlePageChange = (pageNumber) => {
        setPage(pageNumber);
    };
    const { userCoinPlan, isFetched } = useSelector((state) => state.coinPlan)


    const currency = useSelector((state) => state.setting.currency);

    useEffect(() => {
        dispatch(getSetting());
    }, []);

    useEffect(() => {
        setData(userCoinPlan)
    }, [userCoinPlan])
    const handleRowsPerPage = (value) => {
        setPage(1);
        setSize(value);
    };
    useEffect(() => {
        if (userId) {
            dispatch(getUserWiseCoinPlan({ page, size, startDate, endDate, userId, search }))
        }
    }, [userId, page, startDate, size, search])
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
                <span className="  text-nowrap">
                    {row?.uniqueId || "-"}
                </span>
            )
        },
        {
            Header: "Payment Gateway",
            body: "paymentGateway",
            Cell: ({ row }) => (
                <span className="  text-nowrap">
                    {row?.paymentGateway || "-"}
                </span>
            )
        },
        {
            Header: "Coin",
            body: "coin",
            Cell: ({ row }) => (
                <div className="userProfile d-flex align-items-center justify-content-center gap-1">
                    <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
                    <span className="  text-nowrap">
                        {row?.coin || "-"}
                    </span>
                </div>
            )
        },
        {
            Header: `Price (${currency})`,
            body: "price",
            Cell: ({ row }) => (
                <span className="  text-nowrap">
                    {row?.price} {currency}
                </span>
            )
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

    ]
    return (
        <>
            <div className="userPage">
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
                                Coin Plan History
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
                {/* {multiButtonSelect == "Coin Plan" && <CoinPlanHistoryPage />} */}
                {/* {multiButtonSelect == "Payment Setting" && <PaymentSettingPage />} */}
                {/* {multiButtonSelect == "Ads Setting" && <AdsSettingPage />}
                {multiButtonSelect == "Currency Setting" && <CurrencySettingPage />} */}

            </div>
        </>
    )
}
export default CoinPlanHistory