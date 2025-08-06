import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { API_URL } from "../../constants/api";

const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}login`, {
      username: email,
      password,
    });

    if (response.data && response.data.status === 200) {
      await AsyncStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const register = async (
  email: string,
  password: string,
  name: string,
  confirm_password: string,
  business_function: string
) => {
  try {
    const response = await axios.post(`${API_URL}register`, {
      email,
      password,
      name,
      confirm_password,
      business_function,
    });
    if (response.data && response.data.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const forgotPassword = async (email: string) => {
  try {
    const response = await axios.post(`${API_URL}forgot-password`, {
      email,
    });

    if (response.status === 200) {
      return email;
    } else {
      throw response;
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const verifyOtp = async (email: string, otp: string) => {
  try {
    const response = await axios.post(`${API_URL}verify-otp`, {
      email,
      otp,
    });
    if (response.data && response.data.status === 200) {
      await AsyncStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const verifyForgotPasswordOtp = async (email: string, otp: string) => {
  try {
    const response = await axios.post(`${API_URL}forgot-verify-otp`, {
      email,
      otp,
    });
    if (response.data && response.data.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const resetPassword = async (
  email: string,
  new_password: string,
  confirm_password: string
) => {
  try {
    const response = await axios.post(`${API_URL}reset-password`, {
      email,
      new_password,
      confirm_password,
    });
    if (response.data && response.data.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem("user");
    return JSON.parse(user || "{}");
  } catch (error) {
    console.error(error);
    return null;
  }
};

const isUserLoggedIn = async () => {
  try {
    const user = await AsyncStorage.getItem("user");

    // check if "expires_in": 1748091488
    if (user) {
      const parsedUser = JSON.parse(user);
      const expiresIn = parsedUser.expires_in;
      const currentTime = Math.floor(Date.now() / 1000);
      if (expiresIn > currentTime) {
        // await AsyncStorage.clear();

        return parsedUser;
      }
    }

    // await AsyncStorage.clear();
    return null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

const socialAuthentication = async (token: string, provider?: string) => {
  try {
    const response = await axios.post(
      `${API_URL}ssologin?token=${token} ${
        provider ? `&provider=${provider}` : ""
      }`
    );
    if (response.data && response.data.status === 200) {
      await AsyncStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const logout = async () => {
  try {
    await AsyncStorage.removeItem("user");
  } catch (error) {
    console.error(error);
  }
};

const authService = {
  login,
  register,
  logout,
  getUser,
  forgotPassword,
  verifyOtp,
  verifyForgotPasswordOtp,
  resetPassword,
  isUserLoggedIn,
  socialAuthentication,
};

export default authService;
