import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./auth.service";

const initialState = {
  user: null,
  isLoading: false,
  isLoggingIn: false,
  isRegistering: false,
  isVerifyingOtp: false,
  error: null as string | null,
  success: false,
  isVerify: false,
  isSocialLogin: false,
  email: "",
  actionType: "",
};

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await authService.login(data.email, data.password);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (
    data: {
      name: string;
      email: string;
      password: string;
      confirm_password: string;
      business_function: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await authService.register(
        data.email,
        data.password,
        data.name,
        data.confirm_password,
        data.business_function
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (data: { otp: string }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { email: string } } };
      const email = state.auth.user?.email;
      if (!email) {
        throw new Error("Email not found");
      }
      const response = await authService.verifyOtp(email, data.otp);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const isUserLoggedIn = createAsyncThunk(
  "auth/isUserLoggedIn",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.isUserLoggedIn();

      if (response && response.token) {
        return response;
      } else {
        return null;
      }
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (data: { email: string }, { rejectWithValue }) => {
    try {
      const response = await authService.forgotPassword(data.email);
      const res = { email: data.email, response };

      return res;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const verifyForgotPasswordOtp = createAsyncThunk(
  "auth/verifyForgotPasswordOtp",
  async (data: { otp: string }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { email: string } };
      const email = state.auth.email;

      if (!email) {
        throw new Error("Email not found");
      }
      const response = await authService.verifyForgotPasswordOtp(
        email,
        data.otp
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (
    data: { email: string; new_password: string; confirm_password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await authService.resetPassword(
        data.email,
        data.new_password,
        data.confirm_password
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const socialAuthentication = createAsyncThunk(
  "auth/socialAuthentication",
  async (data: { token: string; provider?: string }, { rejectWithValue }) => {
    try {
      const response = await authService.socialAuthentication(
        data.token,
        data.provider
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      return;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: (state) => {
      state.error = null;
      state.isLoading = false;
      state.success = false;
      state.isVerify = false;
      state.isSocialLogin = false;
      state.actionType = "";
      state.isLoggingIn = false;
      state.isRegistering = false;
      state.isVerifyingOtp = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.isLoggingIn = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.isLoggingIn = false;
      state.user = action.payload;
      state.success = true;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.isLoggingIn = false;
      state.error = action?.payload as string;
    });
    builder.addCase(register.pending, (state) => {
      state.isRegistering = true;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      state.isRegistering = false;
      state.user = action.payload;
      state.success = true;
    });
    builder.addCase(register.rejected, (state, action) => {
      state.isRegistering = false;
      state.error = action?.payload as string;
    });
    builder.addCase(verifyOtp.pending, (state) => {
      state.isVerifyingOtp = true;
    });
    builder.addCase(verifyOtp.fulfilled, (state, action) => {
      state.isVerifyingOtp = false;
      state.user = action.payload;
      state.success = true;
      state.isVerify = true;
    });
    builder.addCase(verifyOtp.rejected, (state, action) => {
      state.isVerifyingOtp = false;
      state.error = action?.payload as string;
    });
    builder.addCase(isUserLoggedIn.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(isUserLoggedIn.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
    });
    builder.addCase(isUserLoggedIn.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(forgotPassword.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.success = true;
      state.email = action.payload.email;
      state.actionType = "forgotPassword/fulfilled";
    });
    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(verifyForgotPasswordOtp.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(verifyForgotPasswordOtp.fulfilled, (state, action) => {
      state.isLoading = false;
      state.success = true;
      state.actionType = "verifyForgotPasswordOtp/fulfilled";
    });
    builder.addCase(verifyForgotPasswordOtp.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(resetPassword.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.success = true;
    });
    builder.addCase(resetPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
    builder.addCase(socialAuthentication.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(socialAuthentication.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.success = true;
      state.isSocialLogin = true;
    });
    builder.addCase(socialAuthentication.rejected, (state, action) => {
      state.isLoading = false;
      state.isSocialLogin = false;
      state.error = action?.payload as string;
    });
    builder.addCase(logout.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(logout.fulfilled, (state) => {
      state.isLoading = false;
      state.user = null;
    });
    builder.addCase(logout.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.payload as string;
    });
  },
});

export const { reset } = authSlice.actions;
export default authSlice.reducer;
