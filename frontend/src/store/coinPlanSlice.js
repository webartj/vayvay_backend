import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";



export const getCoinPlan = createAsyncThunk("admin/getCoinPlan/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/coinPlan/get?start=${payload?.page}&limit=${payload?.size}`)
        return response;
    }
)
export const getAllCoinPlan = createAsyncThunk("admin/getAllCoinPlan/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/coinPlan/fetchCoinplanHistory?start=${payload?.page}&limit=${payload?.size}&startDate=${payload?.startDate}&endDate=${payload?.endDate}&paymentGateway=${payload?.paymentGateway || ""}&search=${payload?.search || ""}`)
        return response;
    }
)
export const getUserWiseCoinPlan = createAsyncThunk("admin/getUserWiseCoinPlan/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/coinPlan/fetchCoinplanHistory?start=${payload?.page}&limit=${payload?.size}&startDate=${payload?.startDate}&endDate=${payload?.endDate}&userId=${payload?.userId}&search=${payload?.search}`)
        return response;
    }
)

export const fetchCoinAndVipHistory = createAsyncThunk("admin/fetchCoinAndVipHistory/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/coinPlan/fetchCoinAndVipHistory?start=${payload?.page}&limit=${payload?.size}&startDate=${payload?.startDate}&endDate=${payload?.endDate}&search=${payload?.search}&paymentGateway=${payload?.paymentGateway || ""}`)
        return response;
    }
)

export const addCoinPlan = createAsyncThunk("admin/addCoinPlan/add",
    async (payload) => {
        const response = await apiInstanceFetch.post(`api/admin/coinPlan/store`, payload)
        return response;
    }
)

export const updateCoinPlan = createAsyncThunk("admin/updateCoinPlan/update",
    async (payload) => {
        const response = await apiInstanceFetch.put(`api/admin/coinPlan/update`, payload)
        return response;
    }
)
export const handleIsActiveCoin = createAsyncThunk("admin/handleIsActiveCoin/update",
    async (payload) => {
        const response = await apiInstanceFetch.put(`api/admin/coinPlan/handleSwitch?coinPlanId=${payload}`)
        return response;
    }
)

export const getAdminCoinAnalytics = createAsyncThunk(
    "admin/coinPlan/getAdminCoinAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/coinPlan/getAdminCoinAnalytics?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getTopEpisodesByCoinUsage = createAsyncThunk(
    "admin/coinPlan/getTopEpisodesByCoinUsage",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/coinPlan/getTopEpisodesByCoinUsage?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getAdminCoinCharts = createAsyncThunk(
    "admin/coinPlan/getAdminCoinCharts",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/coinPlan/getAdminCoinCharts?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

const coinPlanSlice = createSlice({
    name: "coinPlan",
    initialState: {
        coinPlan: [],
        allCoinPlan: [],
        totalEarnings: 0,
        userCoinPlan: [],
        isLoading: false,
        isFetched: false,
        total: 0,
        analytics: null, // For cards
        topEpisodes: [], // For top episodes chart/list
        coinCharts: null, // For trend and distribution charts
        coinAndVipHistory: [],
        isAnalyticsFetched: false,
        isTopEpisodesFetched: false,
        isCoinChartsFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        // ... (existing cases)
        builder.addCase(
            getCoinPlan.pending,
            (state, action) => {
                state.isLoading = true;
                state.isFetched = false;
            }
        );
        builder.addCase(
            getCoinPlan.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                state.coinPlan = action.payload.data;
            }
        );
        builder.addCase(
            getCoinPlan.rejected,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            getAllCoinPlan.pending,
            (state, action) => {
                state.isLoading = true;
                state.isFetched = false;
            }
        );
        builder.addCase(
            getAllCoinPlan.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                state.allCoinPlan = action?.payload?.history;
                state.totalEarnings = action?.payload?.totalAdminEarnings;
                state.total = action?.payload?.totalHistory || action?.payload?.total || 0;
            }
        );
        builder.addCase(
            getAllCoinPlan.rejected,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            getUserWiseCoinPlan.pending,
            (state, action) => {
                state.isLoading = true;
                state.isFetched = false;
            }
        );
        builder.addCase(
            getUserWiseCoinPlan.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.userCoinPlan = action?.payload?.history;
                state.isFetched = true;
            }
        );
        builder.addCase(
            getUserWiseCoinPlan.rejected,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            fetchCoinAndVipHistory.pending,
            (state, action) => {
                state.isLoading = true;
                state.isFetched = false;
            }
        );
        builder.addCase(
            fetchCoinAndVipHistory.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                state.coinAndVipHistory = action?.payload?.history;
                state.totalEarnings = action?.payload?.totalAdminEarnings;
                state.total = action?.payload?.totalHistory || action?.payload?.total || 0;
            }
        );
        builder.addCase(
            fetchCoinAndVipHistory.rejected,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            updateCoinPlan.pending,
            (state, action) => {
                state.isLoading = true;
            }
        )
        builder.addCase(
            updateCoinPlan.fulfilled,
            (state, action) => {
                state.isLoading = false;
            }
        )

        // New Thunks
        builder.addCase(getAdminCoinAnalytics.pending, (state) => {
            state.isAnalyticsFetched = false;
        });
        builder.addCase(getAdminCoinAnalytics.fulfilled, (state, action) => {
            state.analytics = action.payload.data;
            state.isAnalyticsFetched = true;
        });
        builder.addCase(getAdminCoinAnalytics.rejected, (state) => {
            state.isAnalyticsFetched = true;
        });

        builder.addCase(getTopEpisodesByCoinUsage.pending, (state) => {
            state.isTopEpisodesFetched = false;
        });
        builder.addCase(getTopEpisodesByCoinUsage.fulfilled, (state, action) => {
            state.topEpisodes = action.payload.data;
            state.isTopEpisodesFetched = true;
        });
        builder.addCase(getTopEpisodesByCoinUsage.rejected, (state) => {
            state.isTopEpisodesFetched = true;
        });

        builder.addCase(getAdminCoinCharts.pending, (state) => {
            state.isCoinChartsFetched = false;
        });
        builder.addCase(getAdminCoinCharts.fulfilled, (state, action) => {
            state.coinCharts = action.payload.data;
            state.isCoinChartsFetched = true;
        });
        builder.addCase(getAdminCoinCharts.rejected, (state) => {
            state.isCoinChartsFetched = true;
        });
    },
});

export default coinPlanSlice.reducer;
