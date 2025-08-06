import axios from "axios";
import { API_URL } from "../../constants/api";

const getMyInterests = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}get-interests`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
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

const setMyInterests = async (interests: string[], token: string) => {
  try {
    const response = await axios.post(
      `${API_URL}save-interests`,
      {
        interests,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data && response.data.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

export default {
  getMyInterests,
  setMyInterests,
};
