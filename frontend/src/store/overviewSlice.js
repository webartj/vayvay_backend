import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getDashboardOverview = createAsyncThunk(
    "admin/dashboard/dashboardOverview",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/dashboardOverview?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getPaidRevenueTrend = createAsyncThunk(
    "admin/dashboard/getPaidRevenueTrend",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getPaidRevenueTrend?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getSeriesRevenueBreakdown = createAsyncThunk(
    "admin/dashboard/getSeriesRevenueBreakdown",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getSeriesRevenueBreakdown?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

const overviewSlice = createSlice({
    name: "overview",
    initialState: {
        overviewData: {},
        revenueTrendData: [],
        seriesRevenueData: [],
        isLoading: false,
        isOverviewFetched: false,
        isRevenueTrendFetched: false,
        isSeriesRevenueFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        // Dashboard Overview
        builder.addCase(getDashboardOverview.pending, (state) => {
            state.isLoading = true;
            state.isOverviewFetched = false;
        });
        builder.addCase(getDashboardOverview.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isOverviewFetched = true;
            state.overviewData = action.payload;
        });
        builder.addCase(getDashboardOverview.rejected, (state, action) => {
            state.isLoading = false;
            state.isOverviewFetched = true;
            setToast("error", action.payload?.message);
        });

        // Paid Revenue Trend
        builder.addCase(getPaidRevenueTrend.pending, (state) => {
            state.isLoading = true;
            state.isRevenueTrendFetched = false;
        });
        builder.addCase(getPaidRevenueTrend.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isRevenueTrendFetched = true;
            state.revenueTrendData = action.payload.data;
        });
        builder.addCase(getPaidRevenueTrend.rejected, (state, action) => {
            state.isLoading = false;
            state.isRevenueTrendFetched = true;
            setToast("error", action.payload?.message);
        });

        // Series Revenue Breakdown
        builder.addCase(getSeriesRevenueBreakdown.pending, (state) => {
            state.isLoading = true;
            state.isSeriesRevenueFetched = false;
        });
        builder.addCase(getSeriesRevenueBreakdown.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSeriesRevenueFetched = true;
            state.seriesRevenueData = action.payload.data;
        });
        builder.addCase(getSeriesRevenueBreakdown.rejected, (state, action) => {
            state.isLoading = false;
            state.isSeriesRevenueFetched = true;
            setToast("error", action.payload?.message);
        });
    },
});

export default overviewSlice.reducer;
