import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiInstanceFetch } from "../util/ApiInstance";

// Get all languages
export const getLanguages = createAsyncThunk(
  "webSeriesLanguage/getLanguages",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.get(
        `api/admin/language/listLanguages${payload?.start ? `?start=${payload?.start}` : ""
        }${payload?.limit ? `&limit=${payload?.limit}` : ""}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Add new language
export const addLanguage = createAsyncThunk(
  "webSeriesLanguage/addLanguage",
  async ({ name }, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.post(
        `api/admin/language/addLanguage?name=${name}`,
        {}
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Edit language
export const editLanguage = createAsyncThunk(
  "webSeriesLanguage/editLanguage",
  async ({ name, languageId }, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.patch(
        `api/admin/language/editLanguage?name=${name}&languageId=${languageId}`,
        {}
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Toggle language status
export const toggleLanguageStatus = createAsyncThunk(
  "webSeriesLanguage/toggleLanguageStatus",
  async ({ languageId }, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.patch(
        `api/admin/language/toggleLanguageStatus?languageId=${languageId}`,
        {}
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Delete language
export const deleteLanguage = createAsyncThunk(
  "webSeriesLanguage/deleteLanguage",
  async ({ languageId }, { rejectWithValue }) => {
    try {
      const response = await apiInstanceFetch.delete(
        `api/admin/language/removeLanguage?languageId=${languageId}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Get language options for dropdowns with search
export const getLanguageOptions = createAsyncThunk(
  "webSeriesLanguage/getLanguageOptions",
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
  languageOptions: [],
  total: 0,
  isLoading: false,
  isFetched: false,
  error: null,
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Get Languages
    builder
      .addCase(getLanguages.pending, (state) => {
        state.isLoading = true;
        state.isFetched = false;
        state.error = null;
      })
      .addCase(getLanguages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isFetched = true;
        state.languages = action.payload.data || [];
        state.total = action.payload.total || 0;
      })
      .addCase(getLanguages.rejected, (state, action) => {
        state.isLoading = false;
        state.isFetched = true;
        state.error = action.payload;
      });

    // Get Language Options
    builder
      .addCase(getLanguageOptions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getLanguageOptions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.languageOptions = action.payload.data || [];
      })
      .addCase(getLanguageOptions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Add Language
    builder
      .addCase(addLanguage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addLanguage.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addLanguage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Edit Language
    builder
      .addCase(editLanguage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(editLanguage.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(editLanguage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Toggle Status
    builder
      .addCase(toggleLanguageStatus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(toggleLanguageStatus.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(toggleLanguageStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Delete Language
    builder
      .addCase(deleteLanguage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteLanguage.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteLanguage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default languageSlice.reducer;
