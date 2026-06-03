import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getEpisodeAnalytics = createAsyncThunk(
    "admin/dashboard/episodeAnalytics",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/shortVideo/getEpisodesTableWithStats?startDate=${payload?.startDate}&endDate=${payload?.endDate}&start=${payload?.start}&limit=${payload?.limit}`
        );
    }
);

export const getEpisodeAnalyticsBySeries = createAsyncThunk(
    "admin/dashboard/episodeAnalyticsBySeries",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/shortVideo/getEpisodeAnalyticsBySeries?startDate=${payload?.startDate}&endDate=${payload?.endDate}&seriesId=${payload?.seriesId}&start=${payload?.start}&limit=${payload?.limit}`
        );
    }
);

const episodeAnalyticsSlice = createSlice({
    name: "episodeAnalytics",
    initialState: {
        episodeData: [],
        totalEpisodes: 0,
        summary: null,
        isLoading: false,
        isFetched: false,
        seriesEpisodeData: [],
        seriesCards: null,
        seriesSummary: null,
        isSeriesLoading: false,
        isSeriesFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getEpisodeAnalytics.pending, (state) => {
            state.isLoading = true;
            state.isFetched = false;
        });
        builder.addCase(getEpisodeAnalytics.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            state.episodeData = action.payload?.data || [];
            state.totalEpisodes = action.payload?.pagination?.totalCount || 0;
            state.summary = action.payload?.summary || null;
        });
        builder.addCase(getEpisodeAnalytics.rejected, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            setToast("error", action.payload?.message);
        });

        // Series Analytics
        builder.addCase(getEpisodeAnalyticsBySeries.pending, (state) => {
            state.isSeriesLoading = true;
            state.isSeriesFetched = false;
        });
        builder.addCase(getEpisodeAnalyticsBySeries.fulfilled, (state, action) => {
            state.isSeriesLoading = false;
            state.isSeriesFetched = true;
            state.seriesEpisodeData = action.payload?.data || [];
            state.seriesCards = action.payload?.cards || null;
            state.seriesSummary = action.payload?.summary || null;
        });
        builder.addCase(getEpisodeAnalyticsBySeries.rejected, (state, action) => {
            state.isSeriesLoading = false;
            state.isSeriesFetched = true;
            setToast("error", action.payload?.message);
        });
    },
});

export default episodeAnalyticsSlice.reducer;
