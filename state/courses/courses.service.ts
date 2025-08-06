import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
// import { Alert } from "react-native";
import { API_URL, API_URL_LLMS } from "../../constants/api";

const getTrendingCourses = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}trending-courses`, {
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

const getMyLearningCourses = async (
  token: string,
  page: number = 1,
  per_page: number = 10,
  search?: string
) => {
  try {
    const response = await axios.get(
      `${API_URL}learning?page=${page}&per_page=${per_page}${
        search ? `&search=${search}` : ""
      }`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getAllCourses = async (token: string, search?: string) => {
  try {
    const response = await axios.get(
      `${API_URL_LLMS}courses?${search ? `search=${search}` : ""}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getCourseDetails = async (token: string, courseId: string) => {
  try {
    const user = await AsyncStorage.getItem("user");
    // Alert.alert(JSON.stringify({ user, courseId }));

    const response = await axios.get(
      `${API_URL}course-details?course_id=${courseId}`,
      {
        headers: {
          // @ts-ignore
          Authorization: `Bearer ${token || JSON.parse(user)?.token}`,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const enrollCourse = async (token: string, courseId: string) => {
  try {
    const response = await axios.post(
      `${API_URL}enroll-course?course_id=${courseId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getCourseReviews = async (token: string, courseId: string) => {
  try {
    const response = await axios.get(
      `${API_URL}course-reviews?course_id=${courseId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const createCourseReview = async (
  token: string,
  courseId: string,
  feedback: string,
  rating: number
) => {
  try {
    const response = await axios.post(
      `${API_URL}course-review?course_id=${courseId}`,
      {
        feedback,
        rating,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return { ...response.data, rating };
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

export default {
  getTrendingCourses,
  getMyLearningCourses,
  getCourseDetails,
  enrollCourse,
  getCourseReviews,
  createCourseReview,
  getAllCourses,
};
