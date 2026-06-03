import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { setToast } from "../util/toastServices";
import { apiInstanceFetch } from "../util/ApiInstance";

export const getStaff = createAsyncThunk(
    "admin/subAdmin/catalogSubAdmins",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/subAdmin/catalogSubAdmins?start=${payload?.page}&limit=${payload?.size}&search=${payload?.search || ""}`
        );
    }
);

export const createStaff = createAsyncThunk(
    "admin/subAdmin/inductSubAdmin",
    async (payload) => {
        return apiInstanceFetch.post("api/admin/subAdmin/inductSubAdmin", payload);
    }
);

export const updateStaff = createAsyncThunk(
    "admin/subAdmin/refineSubAdmin",
    async (payload) => {
        return apiInstanceFetch.patch(`api/admin/subAdmin/refineSubAdmin`, payload);
    }
);

export const deleteStaff = createAsyncThunk(
    "admin/subAdmin/decommissionSubAdmin",
    async (payload) => {
        return apiInstanceFetch.delete(`api/admin/subAdmin/decommissionSubAdmin?subAdminId=${payload}`);
    }
);

export const toggleStaffStatus = createAsyncThunk(
    "admin/subAdmin/transitionSubAdminState",
    async (payload) => {
        return apiInstanceFetch.patch(`api/admin/subAdmin/transitionSubAdminState?subAdminId=${payload}`,{});
    }
);

const staffSlice = createSlice({
    name: "staff",
    initialState: {
        staff: [],
        totalStaff: 0,
        isLoading: false,
        isFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getStaff.pending, (state) => {
            state.isLoading = true;
            state.isFetched = false;
        });
        builder.addCase(getStaff.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            if (action.payload.status) {
                state.staff = action.payload.data;
                state.totalStaff = action.payload.total;
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(getStaff.rejected, (state) => {
            state.isLoading = false;
            state.isFetched = true;
        });

        builder.addCase(createStaff.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(createStaff.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                state.staff.unshift(action.payload.subAdmin);
                state.totalStaff += 1;
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(createStaff.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(updateStaff.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(updateStaff.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                const index = state.staff.findIndex(
                    (s) => s._id === action.payload.subAdmin._id
                );
                if (index !== -1) {
                    state.staff[index] = action.payload.subAdmin;
                }
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(updateStaff.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(deleteStaff.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(deleteStaff.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                state.staff = state.staff.filter(
                    (s) => s._id !== action.meta.arg
                );
                state.totalStaff -= 1;
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(deleteStaff.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(toggleStaffStatus.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(toggleStaffStatus.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                const index = state.staff.findIndex(
                    (s) => s._id === action.payload.data._id
                );
                if (index !== -1) {
                    state.staff[index].isActive = action.payload.data.isActive;
                }
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(toggleStaffStatus.rejected, (state) => {
            state.isLoading = false;
        });
    },
});

export default staffSlice.reducer;
