import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getRevenueAnalytics = createAsyncThunk(
    "admin/dashboard/getRevenueAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getRevenueAnalytics?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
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

export const getPaidRevenue = createAsyncThunk(
    "admin/dashboard/getPaidRevenue",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getPaidRevenue?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getTopRevenueEpisodes = createAsyncThunk(
    "admin/dashboard/getTopRevenueEpisodes",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getTopRevenueEpisodes?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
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

export const getRevenueBreakdown = createAsyncThunk(
    "api/admin/dashboard/getRevenueBreakdown",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/dashboard/getRevenueBreakdown?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

const monetizationSlice = createSlice({
    name: "monetization",
    initialState: {
        revenueAnalytics: null, // Cards data
        paidRevenueTrend: [], // Trend charts
        revenueBySeries: [], // Pie chart
        topPaidEpisodes: [], // Bar chart
        episodeData: [], // Episodes table
        seriesData: [], // Series table
        revenueBreakdown: [], // Revenue breakdown table
        isLoading: false,
        isRevenueAnalyticsFetched: false,
        isPaidRevenueTrendFetched: false,
        isPaidRevenueFetched: false,
        isTopRevenueEpisodesFetched: false,
        isSeriesRevenueBreakdownFetched: false,
        isRevenueBreakdownFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        // Revenue Analytics
        builder.addCase(getRevenueAnalytics.pending, (state) => { state.isLoading = true; state.isRevenueAnalyticsFetched = false; });
        builder.addCase(getRevenueAnalytics.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isRevenueAnalyticsFetched = true;
            state.revenueAnalytics = action.payload.data;
        });
        builder.addCase(getRevenueAnalytics.rejected, (state, action) => {
            state.isLoading = false;
            state.isRevenueAnalyticsFetched = true;
            setToast("error", action.payload?.message);
        });

        // Paid Revenue Trend
        builder.addCase(getPaidRevenueTrend.pending, (state) => { state.isLoading = true; state.isPaidRevenueTrendFetched = false; });
        builder.addCase(getPaidRevenueTrend.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isPaidRevenueTrendFetched = true;
            state.paidRevenueTrend = action.payload.data;
        });
        builder.addCase(getPaidRevenueTrend.rejected, (state, action) => {
            state.isLoading = false;
            state.isPaidRevenueTrendFetched = true;
            setToast("error", action.payload?.message);
        });

        // Paid Revenue (Pie & Bar charts)
        builder.addCase(getPaidRevenue.pending, (state) => { state.isLoading = true; state.isPaidRevenueFetched = false; });
        builder.addCase(getPaidRevenue.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isPaidRevenueFetched = true;
            state.revenueBySeries = action.payload.data?.revenueBySeries || [];
            state.topPaidEpisodes = action.payload.data?.topPaidEpisodes || [];
        });
        builder.addCase(getPaidRevenue.rejected, (state, action) => {
            state.isLoading = false;
            state.isPaidRevenueFetched = true;
            setToast("error", action.payload?.message);
        });

        // Top Revenue Episodes Table
        builder.addCase(getTopRevenueEpisodes.pending, (state) => { state.isLoading = true; state.isTopRevenueEpisodesFetched = false; });
        builder.addCase(getTopRevenueEpisodes.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isTopRevenueEpisodesFetched = true;
            state.episodeData = action.payload.data;
        });
        builder.addCase(getTopRevenueEpisodes.rejected, (state, action) => {
            state.isLoading = false;
            state.isTopRevenueEpisodesFetched = true;
            setToast("error", action.payload?.message);
        });

        // Series Revenue Breakdown Table
        builder.addCase(getSeriesRevenueBreakdown.pending, (state) => { state.isLoading = true; state.isSeriesRevenueBreakdownFetched = false; });
        builder.addCase(getSeriesRevenueBreakdown.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSeriesRevenueBreakdownFetched = true;
            state.seriesData = action.payload.data;
        });
        builder.addCase(getSeriesRevenueBreakdown.rejected, (state, action) => {
            state.isLoading = false;
            state.isSeriesRevenueBreakdownFetched = true;
            setToast("error", action.payload?.message);
        });

        // Revenue Breakdown Table
        builder.addCase(getRevenueBreakdown.pending, (state) => { state.isLoading = true; state.isRevenueBreakdownFetched = false; });
        builder.addCase(getRevenueBreakdown.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isRevenueBreakdownFetched = true;
            state.revenueBreakdown = action.payload?.revenue || action.payload?.data || [];
        });
        builder.addCase(getRevenueBreakdown.rejected, (state, action) => {
            state.isLoading = false;
            state.isRevenueBreakdownFetched = true;
            setToast("error", action.payload?.message);
        });
    },
});

export default monetizationSlice.reducer;
