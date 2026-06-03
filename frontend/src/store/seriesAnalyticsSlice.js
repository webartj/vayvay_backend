import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getSeriesAnalytics = createAsyncThunk(
    "admin/dashboard/seriesAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/movieSeries/getSeriesAnalyticsTable?startDate=${payload?.startDate}&endDate=${payload?.endDate}&start=${payload?.start}&limit=${payload?.limit}`
        );
    }
);

export const getSeriesAnalyticsStats = createAsyncThunk(
    "admin/movieSeries/getSeriesAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/movieSeries/getSeriesAnalytics?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

const seriesAnalyticsSlice = createSlice({
    name: "seriesAnalytics",
    initialState: {
        seriesData: [],
        totalSeries: 0,
        stats: null,
        isLoading: false,
        isFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getSeriesAnalytics.pending, (state) => {
            state.isLoading = true;
            state.isFetched = false;
        });
        builder.addCase(getSeriesAnalytics.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            state.seriesData = action.payload?.data || [];
            state.totalSeries = action.payload?.pagination?.totalCount || 0;
        });
        builder.addCase(getSeriesAnalytics.rejected, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            setToast("error", action.payload?.message);
        });

        // Stats
        builder.addCase(getSeriesAnalyticsStats.pending, (state) => {
            // We might not want to show global loading for just stats if table is separate, 
            // but for now let's keep it simple or maybe not block the table? 
            // Let's assume shared loading is fine or just don't set global isLoading for stats if we want non-blocking
        });
        builder.addCase(getSeriesAnalyticsStats.fulfilled, (state, action) => {
            state.stats = action.payload.data;
        });
        builder.addCase(getSeriesAnalyticsStats.rejected, (state, action) => {
            setToast("error", action.payload?.message);
        });
    },
});

export default seriesAnalyticsSlice.reducer;
