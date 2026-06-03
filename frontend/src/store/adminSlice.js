"use client";

import { apiInstance, apiInstanceFetch } from "../util/ApiInstance";
import { jwtDecode } from "jwt-decode";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { setToast } from "../util/toastServices";
import { SetDevKey, setToken } from "../util/setAuthAxios";
import { secretKey } from "../util/config";
import axios from "axios";
import { toast } from "react-toastify";

export const signUpAdmin = createAsyncThunk(
    "api/admin/admin/create",
    async (payload) => {
        return apiInstanceFetch.post("api/admin/admin/create", payload);
    }
);

export const login = createAsyncThunk("admin/admin/login", async (payload) => {
    const response = await axios.post("api/admin/admin/login", payload);
    return response;
});



export const adminProfileGet = createAsyncThunk(
    "admin/adminProfileGet/profile",
    async (payload) => {
        const response = await apiInstanceFetch.get(
            `api/admin/admin/getProfile`
        );
        return response;
    }
);

export const adminProfileUpdate = createAsyncThunk(
    "admin/admin/updateProfile",
    async (payload) => {
        const response = await apiInstanceFetch.put(
            `api/admin/admin/updateProfile`,
            payload
        );
        return response;
    }
);

export const updateAdminPassword = createAsyncThunk(
    "admin/admin/updatePassword",
    async (payload) => {
        const response = await apiInstanceFetch.put(
            `api/admin/admin/updatePassword`,
            payload
        );
        return response;
    }
);

export const sendEmail = createAsyncThunk(
    "admin/admin/forgotPassword",
    async (payload) => {
        return apiInstance.post(
            `api/admin/admin/forgotPassword?email=${payload?.email}`
        );
    }
);

export const uploadImageNotification = createAsyncThunk(
    "admin/uploadImage/add",

    async (payload) => {


        const response = await axios.post(
            `api/admin/file/upload-file`,
            payload,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `${sessionStorage.getItem("token")}`,
                    "key": secretKey
                },
            }
        );
        return response;
    }
);

export const sendNotification = createAsyncThunk(
    "admin/admin/notification",
    async (payload) => {

        return await axios.post("/api/admin/notification", payload);
    }
);

const adminSlice = createSlice({
    name: "admin",
    initialState: {
        isAuth: false,
        admin: {},
        isLoading: false,
        loginType: "admin",
        permissions: [],
    },
    reducers: {
        logoutApi(state, action) {
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("admin_");
            sessionStorage.removeItem("key");
            sessionStorage.removeItem("isAuth");
            sessionStorage.removeItem("loginType");
            sessionStorage.removeItem("permissions");
            state.admin = {};
            state.isAuth = false;
            state.loginType = "admin";
            state.permissions = [];
        },
        setHydrate(state, action) {
            state.isAuth = action.payload.isAuth;
            state.admin = action.payload.admin;
            state.loginType = action.payload.loginType;
            state.permissions = action.payload.permissions;
        }
    },

    extraReducers: (builder) => {
        builder.addCase(signUpAdmin.pending, (state, action) => {
            state.isLoading = true;
        });

        builder.addCase(signUpAdmin.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload && action.payload?.status !== false) {
                setToast("success", "Admin sign up Successfully");
                setTimeout(() => {
                    window.location.href = "/";
                }, 100);
            } else {
                setToast("error", action.payload?.message);
            }
        });
        builder.addCase(signUpAdmin.rejected, (state, action) => {
            state.isLoading = false;
            setToast("error", action.payload?.message);
        });

        builder.addCase(login.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(login.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload?.data.status) {
                const token = action.payload.data.token;
                const decodedToken = jwtDecode(token);
                state.isAuth = true;

                // Handle SubAdmin role if present in response
                if (action.payload.data.subAdmin) {
                    state.admin = decodedToken;
                    state.loginType = "staff";
                    state.permissions = action.payload.data.subAdmin?.permissions || [];

                    sessionStorage.setItem("admin_", JSON.stringify(action.payload.data.subAdmin));
                    sessionStorage.setItem("loginType", "staff");
                    sessionStorage.setItem("permissions", JSON.stringify(state.permissions));
                    sessionStorage.setItem("token", token);
                } else {
                    state.admin = decodedToken;
                    state.loginType = "admin";
                    state.permissions = [];

                    sessionStorage.setItem("admin_", JSON.stringify(decodedToken));
                    sessionStorage.setItem("loginType", "admin");
                    sessionStorage.setItem("permissions", JSON.stringify([]));
                    sessionStorage.setItem("token", token);
                }
                setToast("success", action.payload.data.message || "Login Successfully");

                axios.defaults.headers.common["Authorization"] = token;
                SetDevKey(secretKey);
                sessionStorage.setItem("isAuth", JSON.stringify(true));
            } else {
                setToast("error", action.payload?.data?.message);
            }
        });
        builder.addCase(login.rejected, (state, action) => {
            state.isLoading = false;
            if (action.payload?.data?.message) {
                setToast("error", action.payload?.data?.message);
            } else {
                setToast("error", "Network Error");
            }
        });


        builder.addCase(adminProfileGet.pending, (state, action) => {

            state.isLoading = true;
        });
        builder.addCase(adminProfileGet.fulfilled, (state, action) => {
            state.isLoading = false;
            state.admin = { ...state.admin, ...action.payload.data };
            sessionStorage.setItem("admin_", JSON.stringify(state.admin));
        });
        builder.addCase(adminProfileGet.rejected, (state, action) => {
            state.isLoading = false;
            setToast("error", action.payload?.message);
        });

        builder.addCase(sendEmail.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(sendEmail.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload?.status) {
                setToast("success", action?.payload?.message);
                window.location.href = "/";
            }
        });
        builder.addCase(sendEmail.rejected, (state, action) => {
            state.isLoading = false;
            setToast("error", action.payload?.message);
        });

        // builder.addCase(
        //   adminProfileUpdate.pending,
        //   (state, action) => {
        //     state.isLoading = true;
        //   }
        // );
        // builder.addCase(
        //   adminProfileUpdate.fulfilled,
        //   (state, action) => {
        //     state.isLoading = false;
        //     if (action.payload.data?.status === true) {
        //       state.admin = action.payload.data?.data;
        //       setToast("success", "Admin profile  update successfully");
        //     } else {
        //       setToast("error", action.payload.data.message);
        //     }
        //   }
        // );
        // builder.addCase(
        //   adminProfileUpdate.rejected,
        //   (state, action) => {
        //     state.isLoading = false;
        //     setToast("error", action.payload?.message);
        //   }
        // );

        builder.addCase(updateAdminPassword.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(updateAdminPassword.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload?.status === true) {
                state.admin = action.payload.data?.data;
                sessionStorage.setItem("admin_", JSON.stringify(state.admin));
                setToast("success", "Admin password update successfully");
                window.location.href = "/";
            } else {
                setToast("error", action.payload?.message);
            }
        });
        builder.addCase(updateAdminPassword.rejected, (state, action) => {
            state.isLoading = false;
            setToast("error", action.payload?.message);
        });
        builder.addCase(adminProfileUpdate.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(adminProfileUpdate.fulfilled, (state, action) => {
            state.isLoading = false;
        });
        builder.addCase(adminProfileUpdate.rejected, (state, action) => {
            state.isLoading = false;
        });
        builder.addCase(sendNotification.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(sendNotification.fulfilled, (state, action) => {
            state.isLoading = false;
            if (action.payload.data.status) {
                toast.success(action?.payload?.data?.message);
            } else {
                toast.error(action?.payload?.data?.message);
            }
        });
        builder.addCase(sendNotification.rejected, (state, action) => {
            state.isLoading = false;
            toast.error(action?.payload?.data?.message);
        });
    },
});

export default adminSlice.reducer;
export const { logoutApi, setHydrate } = adminSlice.actions;
