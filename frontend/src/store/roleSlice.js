import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { setToast } from "../util/toastServices";
import { apiInstanceFetch } from "../util/ApiInstance";

export const getRoles = createAsyncThunk(
    "admin/role/catalogRoles",
    async (payload) => {
        return apiInstanceFetch.get(
            `api/admin/role/catalogRoles?start=${payload?.page}&limit=${payload?.size}&search=${payload?.search || ""}`
        );
    }
);

export const fetchAssignableRoles = createAsyncThunk(
    "admin/role/fetchAssignableRoles",
    async () => {
        return apiInstanceFetch.get("api/admin/role/fetchAssignableRoles");
    }
);

export const createRole = createAsyncThunk(
    "admin/role/forgeRole",
    async (payload) => {
        return apiInstanceFetch.post("api/admin/role/forgeRole", payload);
    }
);

export const updateRole = createAsyncThunk(
    "admin/role/updateRole",
    async (payload) => {
        return apiInstanceFetch.patch(`api/admin/role/refineRole`, payload);
    }
);

export const deleteRole = createAsyncThunk(
    "admin/role/decommissionRole",
    async (payload) => {
        return apiInstanceFetch.delete(`api/admin/role/decommissionRole?roleId=${payload}`);
    }
);

export const toggleRoleStatus = createAsyncThunk(
    "admin/role/transitionRoleState",
    async (payload) => {
        return apiInstanceFetch.patch(`api/admin/role/transitionRoleState?roleId=${payload}`);
    }
);

const roleSlice = createSlice({
    name: "roles",
    initialState: {
        roles: [],
        assignableRoles: [],
        totalRoles: 0,
        isLoading: false,
        isFetched: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getRoles.pending, (state) => {
            state.isLoading = true;
            state.isFetched = false;
        });
        builder.addCase(getRoles.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isFetched = true;
            if (action.payload.status) {
                state.roles = action.payload.data;
                state.totalRoles = action.payload.total;
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(getRoles.rejected, (state) => {
            state.isLoading = false;
            state.isFetched = true;
        });

        builder.addCase(fetchAssignableRoles.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchAssignableRoles.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                state.assignableRoles = action.payload.data;
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(fetchAssignableRoles.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(createRole.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(createRole.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                state.roles.unshift(action.payload.data);
                state.totalRoles += 1;
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(createRole.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(updateRole.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(updateRole.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                const index = state.roles.findIndex(
                    (role) => role._id === action.payload.data._id
                );
                if (index !== -1) {
                    state.roles[index] = action.payload.data;
                }
                setToast("success", action.payload.message);
            } else {
                setToast("warning", action.payload.message);
            }
        });
        builder.addCase(updateRole.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(deleteRole.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(deleteRole.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                state.roles = state.roles.filter(
                    (role) => role._id !== action.meta.arg
                );
                state.totalRoles -= 1;
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(deleteRole.rejected, (state) => {
            state.isLoading = false;
        });

        builder.addCase(toggleRoleStatus.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(toggleRoleStatus.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.status) {
                const index = state.roles.findIndex(
                    (role) => role._id === action.payload.data._id
                );
                if (index !== -1) {
                    state.roles[index].isActive = action.payload.data.isActive;
                }
                setToast("success", action.payload.message);
            } else {
                setToast("error", action.payload.message);
            }
        });
        builder.addCase(toggleRoleStatus.rejected, (state) => {
            state.isLoading = false;
        });
    },
});

export default roleSlice.reducer;
