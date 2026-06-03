import { toast } from "react-toastify";
import { apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";



export const getFilmCategory = createAsyncThunk("admin/getFilmCategory/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/category/fetchCategory?start=${payload?.page}&limit=${payload?.size}`)
        return response;
    }
)
export const getFilmActiveCategory = createAsyncThunk("admin/getFilmActiveCategory/get",
    async (payload) => {
        const response = await apiInstanceFetch.get(`api/admin/category/getFilmCategoryOptions`)
        return response.data;
    }
)

export const addFilmCategory = createAsyncThunk("admin/addFilmCategory/add",
    async (payload) => {
        const response = await apiInstanceFetch.post(`api/admin/category/createCategory`, payload?.data)
        return response;
    }
)

export const editFilmCategory = createAsyncThunk("admin/editFilmCategory/update",
    async (payload) => {
        const response = await apiInstanceFetch.put(`api/admin/category/updateCategory?categoryId=${payload?.categoryId}`, payload?.data)
        return response;
    }
)
export const filmCategoryActive = createAsyncThunk("admin/filmCategoryActive/update",
    async (payload) => {
        const response = await apiInstanceFetch.put(`api/admin/category/modifyActiveState?categoryId=${payload}`)
        return response;
    }
)

// modifyActiveState


export const deleteFilmCategory = createAsyncThunk("admin/deleteFilmCategory/delete",
    async (payload) => {
        const response = await apiInstanceFetch.delete(`api/admin/category/deleteCategory?categoryId=${payload}`)
        return response;
    }
)

export const getFilmCategoryOptions = createAsyncThunk("admin/getFilmCategoryOptions/get",
    async (search) => {
        const response = await apiInstanceFetch.get(`api/admin/category/getFilmCategoryOptions?search=${search || ""}`)
        return response.data;
    }
)

const filmSlice = createSlice({
    name: "films",
    initialState: {
        filmsCategory: [],
        filmsActiveCategory: [],
        categoryOptions: [],
        dailyReward: [],
        isLoading: false,
        isFetched: false,
        total: 0,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(
            getFilmCategory.pending,
            (state, action) => {
                state.isLoading = true;
                state.isFetched = false;
            }
        );
        builder.addCase(
            getFilmCategory.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                state.filmsCategory = action.payload.data;
                state.total = action.payload.total;
            }
        );
        builder.addCase(
            getFilmCategory.rejected,
            (state, action) => {
                state.isLoading = false;
                state.isFetched = true;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            getFilmActiveCategory.pending,
            (state, action) => {
                state.isLoading = true;
            }
        );
        builder.addCase(
            getFilmActiveCategory.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.filmsActiveCategory = action.payload;
            }
        );
        builder.addCase(
            getFilmActiveCategory.rejected,
            (state, action) => {
                state.isLoading = false;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            getFilmCategoryOptions.pending,
            (state, action) => {
                state.isLoading = true;
            }
        );
        builder.addCase(
            getFilmCategoryOptions.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.categoryOptions = action.payload;
            }
        );
        builder.addCase(
            getFilmCategoryOptions.rejected,
            (state, action) => {
                state.isLoading = false;
                setToast("error", action.payload?.message);
            }
        );
        builder.addCase(
            editFilmCategory.pending,
            (state, action) => {
                state.isLoading = true;
            }
        )
        builder.addCase(
            editFilmCategory.fulfilled,
            (state, action) => {
                state.isLoading = false;
            }
        )
        builder.addCase(
            deleteFilmCategory.pending,
            (state, action) => {
                state.isLoading = true;
            }
        )
        builder.addCase(
            deleteFilmCategory.fulfilled,
            (state, action) => {
                state.isLoading = false;
                state.filmsCategory = state.filmsCategory.filter(
                    (item) => item._id !== action.meta.arg
                );
                toast.success(action?.payload?.message || "Film category deleted successfully");
            }
        )
    },
});

export default filmSlice.reducer;
