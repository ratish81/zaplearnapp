import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import interestsService from "./interests.service";

const initialState = {
  interests: [],
  isLoading: false,
  isSaving: false,
  error: null as string | null,
  success: false,
};

export const getMyInterests = createAsyncThunk(
  "interests/getMyInterests",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await interestsService.getMyInterests(
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const setMyInterests = createAsyncThunk(
  "interests/setMyInterests",
  async (interests: string[], { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await interestsService.setMyInterests(
        interests,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const interestsSlice = createSlice({
  name: "interests",
  initialState,
  reducers: {
    reset: (state) => {
      state.error = null;
      state.isLoading = false;
      state.isSaving = false;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getMyInterests.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getMyInterests.fulfilled, (state, action) => {
      state.isLoading = false;
      state.interests = action.payload.interests;
    });
    builder.addCase(getMyInterests.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(setMyInterests.pending, (state) => {
      state.isSaving = true;
    });
    builder.addCase(setMyInterests.fulfilled, (state, action) => {
      state.isSaving = false;
      // state.interests = action.payload || [];
      state.success = true;
    });
    builder.addCase(setMyInterests.rejected, (state, action) => {
      state.isSaving = false;
      state.error = action?.payload as string;
    });
  },
});

export const { reset } = interestsSlice.actions;
export default interestsSlice.reducer;
