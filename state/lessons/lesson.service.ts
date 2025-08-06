import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import { API_URL, API_URL_LLMS } from "../../constants/api";

const getHomeLessonVideos = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}merged-free-lessons`, {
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

const likeALesson = async (id: string, token: string) => {
  try {
    const response = await axios.post(
      `${API_URL}lesson-like`,
      {
        lesson_id: id,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return { id, ...response.data };
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getLessonComments = async (lessonId: string, token: string) => {
  try {
    const response = await axios.get(
      `${API_URL}lesson-comments?lesson_id=${lessonId}`,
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

const commentOnLesson = async (
  { lessonId, content }: { lessonId: string; content: string },
  token: string
) => {
  try {
    const response = await axios.post(
      `${API_URL}lesson-comment`,
      {
        lesson_id: lessonId,
        content,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return { lessonId, ...response.data?.comment };
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const likeAComment = async (id: string, token: string) => {
  try {
    const response = await axios.post(
      `${API_URL}comment-like`,
      {
        comment_id: id,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      return {
        ...response.data,
        comment_id: id,
      };
    } else {
      throw response;
    }
  } catch (error) {
    throw error;
  }
};

const getCourseLessons = async (courseId: string, token: string) => {
  try {
    let user = await AsyncStorage.getItem("user");

    if (!user) {
      router.push("/(auth)/login");
    }

    user = user ? JSON.parse(user) : null;

    const response = await axios.get(
      `${API_URL}course-lessons?course_id=${courseId}`,
      {
        headers: {
          Authorization: `Bearer ${user && user.token ? user.token : token}`,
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

const getLessonQuiz = async (quizId: string, token: string) => {
  try {
    const response = await axios.get(`${API_URL}quiz?id=${quizId}`, {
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

const submitQuiz = async (quiz_id: string, answers: any, token: string) => {
  try {
    const response = await axios.post(
      `${API_URL}quiz/submit`,
      {
        quiz_id,
        ...answers,
      },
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

const markLessonAsWatched = async (lessonId: string, token: string) => {
  try {
    const response = await axios.post(
      `${API_URL_LLMS}mark-watched`,
      {
        lesson_id: lessonId,
      },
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

export default {
  getHomeLessonVideos,
  likeALesson,
  commentOnLesson,
  likeAComment,
  getLessonComments,
  getCourseLessons,
  getLessonQuiz,
  markLessonAsWatched,
  submitQuiz,
};
