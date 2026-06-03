import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiInstance, apiInstanceFetch } from "../util/ApiInstance";
import { setToast } from "../util/toastServices";
import axios from "axios";
import { baseURL, secretKey } from "../util/config";

// 1. Get All Languages
export const getAllLanguages = createAsyncThunk(
  "admin/language/getAll",
  async (payload) => {
    return apiInstanceFetch.get(
      `api/admin/languageForTranslation/findAll?start=${payload?.start || 1}&limit=${payload?.limit || 10}${payload?.search ? `&search=${payload?.search}` : ""}`
    );
  }
);

// 2. Create Language
export const createLanguage = createAsyncThunk(
  "admin/language/create",
  async (payload) => {
    return apiInstanceFetch.post("api/admin/languageForTranslation/spawnLanguage", payload);
  }
);

// 3. Get Single Language
export const getLanguage = createAsyncThunk(
  "admin/language/get",
  async (languageCode) => {
    return apiInstanceFetch.get(`api/admin/languageForTranslation/find?languageCode=${languageCode}`);
  }
);

// 4. Update Language
export const updateLanguage = createAsyncThunk(
  "admin/language/update",
  async (payload) => {
    return apiInstanceFetch.patch("api/admin/languageForTranslation/upgrade", payload);
  }
);

// 5. Toggle isActive / isDefault
export const toggleLanguage = createAsyncThunk(
  "admin/language/toggle",
  async (payload) => {
    return apiInstanceFetch.patch(
      `api/admin/languageForTranslation/switchTheSwitch?languageCode=${payload.languageCode}&toggleType=${payload.toggleType}`
    );
  }
);

// 6. Delete Language
export const deleteLanguage = createAsyncThunk(
  "admin/language/delete",
  async (languageCode) => {
    return apiInstanceFetch.delete(`api/admin/languageForTranslation/demolish?languageCode=${languageCode}`);
  }
);

// 7. Upload Translations via CSV
export const uploadTranslations = createAsyncThunk(
  "admin/translation/upload",
  async (formData) => {
    return axios.post(`${baseURL}api/admin/translation/fill`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        "Authorization": `${sessionStorage.getItem("token")}`,
        "key": secretKey
      },
    });
  }
);

// 8. Download Translations CSV
export const downloadTranslationsCSV = createAsyncThunk(
  "admin/translation/download",
  async () => {
    return axios.get(`${baseURL}api/admin/translation/getCSV`, {
      responseType: "blob",
      headers: {
        "Authorization": sessionStorage.getItem("token"),
        "key": secretKey,
      },
    });
  }
);

// 9. Update Translation Key-Value
export const updateLanguageTranslations = createAsyncThunk(
  "admin/translation/update",
  async (payload) => {
    return apiInstanceFetch.patch("api/admin/translation/upgrade", payload);
  }
);

// 10. Get Translations for a Language
export const getLanguageTranslations = createAsyncThunk(
  "admin/translation/get",
  async (payload) => {
    const { languageCode, module, search } = payload;
    let url = `api/admin/translation/find?languageCode=${languageCode}`;
    if (module) url += `&module=${module}`;
    if (search) url += `&search=${search}`;
    return apiInstanceFetch.get(url);
  }
);

// Kept for backward compatibility if needed by other modules
export const getLanguageOptions = createAsyncThunk(
  "language/getLanguageOptions",
  async (search, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.get(
        `api/admin/language/getLanguageOptions?search=${search || ""}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const initialState = {
  languages: [],
  translations: null,
  languageOptions: [],
  totalLanguages: 0,
  isLoading: false,
  isFetched: false,
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllLanguages.pending, (state) => {
        state.isLoading = true;
        state.isFetched = false;
      })
      .addCase(getAllLanguages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isFetched = true;
        state.languages =  action.payload.data || [];
        state.totalLanguages = action.payload.total || 0;
      })
      .addCase(getAllLanguages.rejected, (state) => {
        state.isLoading = false;
        state.isFetched = true;
      });

    builder
      .addCase(getLanguage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getLanguage.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          state.languages = [action.payload.data];
          state.totalLanguages = 1;
        }
      })
      .addCase(getLanguage.rejected, (state) => {
        state.isLoading = false;
      });

    builder
      .addCase(createLanguage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createLanguage.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          state.languages.unshift(action.payload.data);
          setToast("success", "Language created successfully");
        } else {
          setToast("error", action.payload.message || "Failed to create language");
        }
      })
      .addCase(createLanguage.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to create language");
      });

    builder
      .addCase(updateLanguage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateLanguage.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          const index = state.languages.findIndex(
            (lang) => lang._id === action.payload.data._id
          );
          if (index !== -1) {
            state.languages[index] = action.payload.data;
          }
          setToast("success", "Language updated successfully");
        } else {
          setToast("error", action.payload.message || "Failed to update language");
        }
      })
      .addCase(updateLanguage.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to update language");
      });

    builder
      .addCase(toggleLanguage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toggleLanguage.fulfilled, (state, action) => {
        state.isLoading = false;
        const response = action.payload;
        const { languageCode, toggleType } = action.meta.arg;

        if (response.status) {
          const languageIndex = state.languages.findIndex(
            (lang) => lang.languageCode === languageCode
          );

          if (languageIndex !== -1) {
            if (toggleType === 1) {
              state.languages[languageIndex].isActive = response.isActive;
            } else if (toggleType === 2) {
              state.languages.forEach((lang) => {
                lang.isDefault = false;
              });
              state.languages[languageIndex].isDefault = true;
            }
          }
          setToast("success", response.message || "Status updated successfully");
        } else {
          setToast("error", response.message || "Something went wrong");
        }
      })
      .addCase(toggleLanguage.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to update status");
      });

    builder
      .addCase(deleteLanguage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteLanguage.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          state.languages = state.languages.filter(
            (lang) => lang.languageCode !== action.meta.arg
          );
          setToast("success", "Language deleted successfully");
        }
        else {
          setToast("error", action.payload.message || "Something went wrong");
        }
      })
      .addCase(deleteLanguage.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to delete language");
      });

    builder
      .addCase(uploadTranslations.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(uploadTranslations.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.data.status) {
          setToast("success", action.payload.data.message);
        } else {
          setToast("error", action.payload.data.message || "Something went wrong");
        }
      })
      .addCase(uploadTranslations.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to upload translations");
      });

    builder
      .addCase(getLanguageTranslations.pending, (state) => {
        state.isLoading = true;
        state.translations = null;
      })
      .addCase(getLanguageTranslations.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          state.translations = action.payload.doc;
        }
      })
      .addCase(getLanguageTranslations.rejected, (state) => {
        state.isLoading = false;
      });

    builder
      .addCase(updateLanguageTranslations.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateLanguageTranslations.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.status) {
          setToast("success", action.payload.message || "Translation updated successfully");
        } else {
          setToast("error", action.payload.message || "Failed to update translation");
        }
      })
      .addCase(updateLanguageTranslations.rejected, (state, action) => {
        state.isLoading = false;
        setToast("error", action.error.message || "Failed to update translation");
      });

    // Backward compatibility case
    builder.addCase(getLanguageOptions.fulfilled, (state, action) => {
      state.languageOptions = action.payload.data || [];
    });
  },
});

export default languageSlice.reducer;
