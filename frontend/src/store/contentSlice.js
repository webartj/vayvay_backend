import { apiInstanceFetch } from "@/util/ApiInstance";
import { secretKey } from "@/util/config";
import { setToast } from "@/util/toastServices";
import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    content: [],
    total: 0,
    isLoading: false,
    isSkeleton: false,
    isFetched: false,
};

export const getContent = createAsyncThunk(
    "admin/contentPage/content",
    async (payload) => {
        return apiInstanceFetch.get(`api/admin/contentPage/getAllContentPages`);
    }
);

export const deleteContent = createAsyncThunk(
    "admin/contentPage/content4",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `api/admin/contentPage/deleteContentPage?contentId=${payload}`
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data || { message: "Something went wrong" }
            );
        }
    }
);

export const createContent = createAsyncThunk(
    "api/admin/contentPage/createContentPage",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `api/admin/contentPage/createContentPage`,
                payload
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data || { message: "Something went wrong" }
            );
        }
    }
);

export const updateContent = createAsyncThunk(
    "admin/contentPage/content3",
    async (payload) => {
        return apiInstanceFetch.patch(
            `api/admin/contentPage/updateContentPage?contentId=${payload?.id}`,
            payload?.data
        );
    }
);

const contentSlice = createSlice({
    name: "content",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getContent.pending, (state, action) => {
            state.isSkeleton = true;
            state.isLoading = true;
            state.isFetched = false;
        });

        builder.addCase(getContent.fulfilled, (state, action) => {
            state.isSkeleton = false;
            state.isLoading = false;
            state.isFetched = true;
            state.content = action.payload.data;
        });
        builder.addCase(getContent.rejected, (state) => {
            state.isSkeleton = false;
            state.isLoading = false;
            state.isFetched = true;
        });

        builder.addCase(createContent.pending, (state, action) => {
            state.isLoading = true;
        });

        builder
            .addCase(createContent.fulfilled, (state, action) => {
                state.isLoading = false;
                if (action.payload.status) {
                    state.content.unshift(action.payload.data);
                    setToast("success", "Content Add Successfully");
                } else {
                    setToast(
                        "error",
                        action.payload.message || "Something went wrong"
                    );
                }
            })
            .addCase(createContent.rejected, (state, action) => {
                state.isLoading = false;
                setToast("error", action.payload?.message || "Request failed");
            });

        builder.addCase(deleteContent.pending, (state, action) => {
            state.isLoading = true;
        });

        builder.addCase(deleteContent.fulfilled, (state, action) => {
            if (action?.payload?.status) {
                state.content = state.content.filter(
                    (content) => content?._id !== action?.meta?.arg
                );
                state.total -= 1;
                setToast("success", "content Delete Successfully");
            } else {
                setToast(
                    "error",
                    action.payload.message || "Something went wrong"
                );
            }
            state.isLoading = false;
        });

        builder.addCase(deleteContent.rejected, (state, action) => {
            state.isLoading = false;
        });

        builder.addCase(updateContent.pending, (state, action) => {
            state.isLoading = true;
        });

        builder.addCase(updateContent.fulfilled, (state, action) => {
            const responseData = action?.payload;
            const updatedItem = responseData?.data;

            if (responseData?.status && updatedItem?._id) {
                const contentIndex = state.content.findIndex(
                    (content) => content._id === updatedItem._id
                );

                if (contentIndex !== -1) {
                    state.content[contentIndex] = {
                        ...state.content[contentIndex],
                        ...updatedItem,
                    };
                }
                setToast("success", "Content Update Successfully");
            } else {
                setToast("error", responseData?.message || "Update failed");
            }

            state.isLoading = false;
        });

        builder.addCase(updateContent.rejected, (state, action) => {
            state.isLoading = false;
        });
    },
});

export default contentSlice.reducer;
