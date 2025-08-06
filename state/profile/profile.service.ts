import axios from "axios";
import { API_URL } from "../../constants/api";

const getUserProfile = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

const updateUserProfile = async (data: any, token: string) => {
  try {
    const response = await axios.post(`${API_URL}update-profile`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const updateProfilePicture = async (data: any, token: string) => {
  try {
    const response = await axios.post(`${API_URL}update-profile`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const removeProfilePicture = async (token: string) => {
  try {
    const response = await axios.post(
      `${API_URL}remove-avatar`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  getUserProfile,
  updateUserProfile,
  updateProfilePicture,
  removeProfilePicture,
};
