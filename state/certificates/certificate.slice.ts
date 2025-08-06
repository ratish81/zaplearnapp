import { Certificate } from "@/types/certificates";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import certificateService from "./certificate.service";

const initialState = {
  certificates: [] as Certificate[],
  isLoading: false,
  error: null as string | null,
  success: false,
};

export const getCertificates = createAsyncThunk(
  "certificates/getCertificates",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await certificateService.getCertificate(
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const certificateSlice = createSlice({
  name: "certificates",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCertificates.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getCertificates.fulfilled, (state, action) => {
      state.isLoading = false;
      state.certificates = action.payload?.certificates;
    });
    builder.addCase(getCertificates.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export default certificateSlice.reducer;
