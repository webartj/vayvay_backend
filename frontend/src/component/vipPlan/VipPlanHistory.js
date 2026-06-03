import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import NewTitle from "../../extra/Title";
import Table from "../../extra/Table";
import Pagination from "../../extra/Pagination";
import moment from "moment";
import Searching from "../../extra/Searching";
import { usePermission } from "../../hooks/usePermission";
import { getAllVipPlan } from "../../store/vipPlanSlice";
import { getSetting } from "../../store/settingSlice";

const VipPlanHistory = () => {
    const { can } = usePermission();
    const canList = can("Order History", "List");

    const dispatch = useDispatch();
    const { setting } = useSelector((state) => state.setting);
    const [page, setPage] = useState(1);
    const [data, setData] = useState([])
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("All");
    const [endDate, setEndDate] = useState("All");
    const [size, setSize] = useState(20);
    const [paymentGateway, setPaymentGateway] = useState("");
    const { vipAllPlan, totalEarnings, total, isFetched } = useSelector(((state) => state.vipPlan));

    const currency = useSelector((state) => state.setting.currency);


    useEffect(() => {
        setData(vipAllPlan)
    }, [vipAllPlan])
    useEffect(() => {
        if (canList) {
            dispatch(getAllVipPlan({ startDate, endDate, page, size, search, paymentGateway }))
        }
    }, [startDate, page, size, search, canList, paymentGateway])
    const handlePageChange = (pageNumber) => {
        setPage(pageNumber);
    };
    useEffect(() => {
      dispatch(getSetting())
    }, [])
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
            Header: 'User',
            body: 'name',
            Cell: ({ row }) => (
                <div className="d-flex align-items-center gap-4">
                    <img
                        src={row?.image || row?.userId?.image || "/user.png"}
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
                    <div className='d-flex flex-column justify-content-center m-2'>
                        <span className="text-nowrap fw-bold text-start" style={{ color: "#333" }}>{row?.name || '-'}</span>
                        {/* <span className="text-nowrap text-secondary text-start" style={{ fontSize: "12px" }}>{row?.username || '-'}</span> */}
                        <span className="text-nowrap text-secondary text-start" style={{ fontSize: "12px" }}>{row?.userUniqueId || '-'}</span>
                    </div>
                </div>
            ),
        },
        {
            Header: "Transaction Id",
            body: "transactionId",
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
        {
            Header: "Date",
            body: "date",
            Cell: ({ row }) => (
                <span className="text-nowrap">
                    {row?.date ? moment(row?.date).format("DD/MM/YYYY, hh:mm A") : "-"}
                </span>
            )
        }


    ]
    return (
        <>
            {/* <div className="userPage">
                <NewTitle
                    dayAnalyticsShow={true}
                    setEndDate={setEndDate}
                    setStartDate={setStartDate}
                    startDate={startDate}
                    endDate={endDate}
                />
            </div> */}
            {/* <div> */}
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
                        Vip Plan History
                    </h5>
                    <div className='d-flex align-items-center'>
                        <div style={{ marginRight: "10px" }}>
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
                                <option value="Razorpay">Razorpay</option>
                                <option value="Stripe">Stripe</option>
                                <option value="Flutterwave">Flutterwave</option>
                                <option value="PayPal">PayPal</option>
                                <option value="Paystack">Paystack</option>
                                <option value="Cashfree">Cashfree</option>
                                <option value="Subscription">Subscription</option>
                            </select>
                        </div>
                        <div className=''>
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
                    userTotal={total}
                    setPage={setPage}
                    handleRowsPerPage={handleRowsPerPage}
                    handlePageChange={handlePageChange}
                />
            </div>
            {/* </div> */}
        </>
    )
}
export default VipPlanHistory