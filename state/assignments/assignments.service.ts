import axios from "axios";
import { API_URL } from "../../constants/api";

const getMyAssessments = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}my-assignment?enrolled=true`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

export default {
  getMyAssessments,
};
