import { useState } from "react";
import RootLayout from "../component/layout/Layout";
import CoinPlanHistoryPage from "../component/coinPlan/CoinPlanHistoryPage";
import NewTitle from "../extra/Title";
import VipPlanHistory from "../component/vipPlan/VipPlanHistory";
import MultiButton from "../extra/MultiButton";
import { usePermission } from "../hooks/usePermission";

const orderHistory = () => {
    const { can } = usePermission();
    const canList = can("Order History", "List");

    const [multiButtonSelect, setMultiButtonSelect] = useState("");
    const [startDate, setStartDate] = useState("All");
    const [endDate, setEndDate] = useState("All");
    const labelData = ["All", "Coin Plan", "VIP Plan"];
    return (
        <>
            <div className="userPage">
                {canList ? (
                    <>
                        <MultiButton
                            multiButtonSelect={
                                multiButtonSelect ? multiButtonSelect : ""
                            }
                            setMultiButtonSelect={
                                setMultiButtonSelect ? setMultiButtonSelect : ""
                            }
                            label={labelData ? labelData : []}
                        />
                        {multiButtonSelect == "All" && <CoinPlanHistoryPage type="All" />}
                        {multiButtonSelect == "Coin Plan" && <CoinPlanHistoryPage type="Coin" />}
                        {multiButtonSelect == "VIP Plan" && <VipPlanHistory />}
                    </>
                ) : (
                    <div className="p-5 text-center">
                        <h5>You do not have permission to view this module.</h5>
                    </div>
                )}
                {/* {multiButtonSelect == "Ads Setting" && <AdsSettingPage />}
                {multiButtonSelect == "Currency Setting" && <CurrencySettingPage />} */}
            </div>
        </>
    );
};
export default orderHistory;
orderHistory.getLayout = function getLayout(page) {
    return <RootLayout>{page}</RootLayout>;
};
