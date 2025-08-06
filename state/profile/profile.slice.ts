import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import profileService from "./profile.service";

const initialState = {
  profile: null,
  isLoading: false,
  error: null as string | null,
  success: false,
  isLoadingUpdateProfilePicture: false,
  successUpdateProfilePicture: false,
};

export const getUserProfile = createAsyncThunk(
  "profile/getUserProfile",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const token = state.auth.user.token;
      const response = await profileService.getUserProfile(token);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "profile/updateUserProfile",
  async (data: any, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const token = state.auth.user.token;
      const response = await profileService.updateUserProfile(data, token);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const updateProfilePicture = createAsyncThunk(
  "profile/updateProfilePicture",
  async (data: any, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const token = state.auth.user.token;
      const response = await profileService.updateProfilePicture(data, token);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const removeProfilePicture = createAsyncThunk(
  "profile/removeProfilePicture",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const token = state.auth.user.token;
      const response = await profileService.removeProfilePicture(token);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.error = null;
      state.success = false;
      state.isLoadingUpdateProfilePicture = false;
      state.successUpdateProfilePicture = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUserProfile.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getUserProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.profile = action.payload;
    });
    builder.addCase(getUserProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(updateUserProfile.pending, (state) => {
      state.isLoading = true;
      state.success = false;
    });
    builder.addCase(updateUserProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      // state.profile = action.payload;
      state.success = true;
    });
    builder.addCase(updateUserProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
      state.success = false;
    });
    builder.addCase(updateProfilePicture.pending, (state) => {
      state.isLoadingUpdateProfilePicture = true;
      state.successUpdateProfilePicture = false;
    });
    builder.addCase(updateProfilePicture.fulfilled, (state, action) => {
      state.isLoadingUpdateProfilePicture = false;
      state.successUpdateProfilePicture = true;
    });
    builder.addCase(updateProfilePicture.rejected, (state, action) => {
      state.isLoadingUpdateProfilePicture = false;
      state.error = action?.payload as string;
      state.successUpdateProfilePicture = false;
    });
    builder.addCase(removeProfilePicture.pending, (state) => {
      state.isLoadingUpdateProfilePicture = true;
      state.successUpdateProfilePicture = false;
    });
    builder.addCase(removeProfilePicture.fulfilled, (state, action) => {
      state.isLoadingUpdateProfilePicture = false;
      state.successUpdateProfilePicture = true; // @ts-ignore
      state.profile.profile_picture_url =
        action.payload?.profile_picture_url ??
        "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg";
    });
    builder.addCase(removeProfilePicture.rejected, (state, action) => {
      state.isLoadingUpdateProfilePicture = false;
      state.error = action?.payload as string;
      state.successUpdateProfilePicture = false;
    });
  },
});

export const { reset } = profileSlice.actions;
export default profileSlice.reducer;
