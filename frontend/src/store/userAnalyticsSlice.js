import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getUserAnalytics = createAsyncThunk(
    "admin/user/getUserAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/user/getUserAnalytics?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getUserCards = createAsyncThunk(
    "admin/user/getUserCards",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/user/getUserCards?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getUserGrowthChart = createAsyncThunk(
    "admin/user/getUserGrowthChart",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/user/getUserGrowthChart?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

export const getUserRetentionAndEngagement = createAsyncThunk(
    "admin/user/getUserRetentionAndEngagement",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/user/getUserRetentionAndEngagement?startDate=${payload?.startDate}&endDate=${payload?.endDate}`
        );
    }
);

const userAnalyticsSlice = createSlice({
    name: "userAnalytics",
    initialState: {
        stats: null,
        userCards: null,
        growthChart: [],
        retentionEngagement: null,
        isLoading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUserAnalytics.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getUserAnalytics.fulfilled, (state, action) => {
            state.isLoading = false;
            state.stats = action.payload.data;
        });
        builder.addCase(getUserAnalytics.rejected, (state, action) => {
            state.isLoading = false;
        });

        builder.addCase(getUserCards.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getUserCards.fulfilled, (state, action) => {
            state.isLoading = false;
            state.userCards = action.payload;
        });
        builder.addCase(getUserCards.rejected, (state, action) => {
            state.isLoading = false;
        });

        builder.addCase(getUserGrowthChart.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getUserGrowthChart.fulfilled, (state, action) => {
            state.isLoading = false;
            state.growthChart = action.payload.data;
        });
        builder.addCase(getUserGrowthChart.rejected, (state, action) => {
            state.isLoading = false;
        });

        builder.addCase(getUserRetentionAndEngagement.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(getUserRetentionAndEngagement.fulfilled, (state, action) => {
            state.isLoading = false;
            state.retentionEngagement = action.payload;
        });
        builder.addCase(getUserRetentionAndEngagement.rejected, (state, action) => {
            state.isLoading = false;
        });
    },
});

export default userAnalyticsSlice.reducer;
