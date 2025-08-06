import { MyAssessment } from "@/types/assignments";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import assignmentsService from "./assignments.service";

const initialState = {
  myAssessments: [] as MyAssessment[],
  isLoading: false,
  error: null as string | null,
  success: false,
};

export const getMyAssessments = createAsyncThunk(
  "assignments/getMyAssessments",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await assignmentsService.getMyAssessments(
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const assignmentsSlice = createSlice({
  name: "assignments",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getMyAssessments.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getMyAssessments.fulfilled, (state, action) => {
      state.isLoading = false;
      state.myAssessments = action.payload?.courses as MyAssessment[];
    });
    builder.addCase(getMyAssessments.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export default assignmentsSlice.reducer;
export const { reset } = assignmentsSlice.actions;
