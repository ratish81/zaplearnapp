import type {
  CourseLesson,
  HomeLessonVideo,
  LessonComment,
  LessonQuizQuestion,
  quizScore,
} from "@/types/lessons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import lessonService from "./lesson.service";

const initialState = {
  homeLessonVideos: [] as HomeLessonVideo[],
  courseLessons: [] as CourseLesson[],
  isLoading: false,
  isCommentLoading: false,
  isCommenting: false,
  isLoadingLessonQuiz: false,
  isLessonQuizSuccess: false,
  isMarkingLessonAsWatched: false,
  lessonQuizQuestions: [] as LessonQuizQuestion[],
  error: null as string | null,
  success: false,
  lessonComments: [] as LessonComment[],
  isSubmittingQuiz: false,
  isQuizSubmitted: false,
  quizScore: null as quizScore | null,
};

export const getHomeLessonVideos = createAsyncThunk(
  "lessons/getHomeLessonVideos",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.getHomeLessonVideos(
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const likeALesson = createAsyncThunk(
  "lessons/likeALesson",
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.likeALesson(
        id,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getLessonComments = createAsyncThunk(
  "lessons/getLessonComments",
  async (lessonId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.getLessonComments(
        lessonId,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const commentOnLesson = createAsyncThunk(
  "lessons/commentOnLesson",
  async (
    { lessonId, content }: { lessonId: string; content: string },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.commentOnLesson(
        { lessonId, content },
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const likeAComment = createAsyncThunk(
  "lessons/likeAComment",
  async (
    { id, isLiked }: { id: string; isLiked: boolean },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.likeAComment(
        id,
        state.auth.user.token
      );
      return { ...response, isLiked };
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getCourseLessons = createAsyncThunk(
  "lessons/getCourseLessons",
  async (courseId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.getCourseLessons(
        courseId,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getLessonQuiz = createAsyncThunk(
  "lessons/getLessonQuiz",
  async (quizId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.getLessonQuiz(
        quizId,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const markLessonAsWatched = createAsyncThunk(
  "lessons/markLessonAsWatched",
  async (lessonId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.markLessonAsWatched(
        lessonId,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const submitQuiz = createAsyncThunk(
  "lessons/submitQuiz",
  async (
    { quiz_id, answers }: { quiz_id: string; answers: any },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await lessonService.submitQuiz(
        quiz_id,
        answers,
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const lessonSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {
    reset: (state) => {
      state.error = null;
      state.isLoading = false;
      state.success = false;
      state.quizScore = null;
      state.isSubmittingQuiz = false;
      state.isLessonQuizSuccess = false;
      state.isQuizSubmitted = false;
    },

    resetHomeLessonVideos: (state) => {
      state.homeLessonVideos = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getHomeLessonVideos.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getHomeLessonVideos.fulfilled, (state, action) => {
      state.isLoading = false;
      // Preserve like status when refreshing the video list
      const currentVideos = new Map(
        state.homeLessonVideos.map((video) => [video.id, video])
      );
      state.homeLessonVideos = action.payload.videos.map(
        (video: HomeLessonVideo) => ({
          ...video,
          is_liked: currentVideos.get(video.id)?.is_liked || video.is_liked,
          likes_count:
            currentVideos.get(video.id)?.likes_count || video.likes_count,
        })
      );
    });
    builder.addCase(getHomeLessonVideos.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(getLessonComments.pending, (state) => {
      state.isCommentLoading = true;
    });
    builder.addCase(getLessonComments.fulfilled, (state, action) => {
      state.isCommentLoading = false;
      state.lessonComments = action.payload.comments;
    });
    builder.addCase(getLessonComments.rejected, (state, action) => {
      state.isCommentLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(likeALesson.pending, (state) => {
      // state.isLoading = false;
    });
    builder.addCase(likeALesson.fulfilled, (state, action) => {
      const lesson = state.homeLessonVideos.find(
        (lesson) => lesson.id === Number(action.payload.id)
      );

      if (lesson) {
        lesson.is_liked = action.payload.liked;
        lesson.likes_count = action.payload.like_count;
      }

      const courseLesson = state.courseLessons.find(
        (lesson) => lesson.id === Number(action.payload.id)
      );
      if (courseLesson) {
        courseLesson.is_liked = action.payload.liked;
        courseLesson.likes_count = action.payload.like_count;
      }
      // state.homeLessonVideos = state.homeLessonVideos.map((lesson) => {
      //   if (lesson.id === action.payload.id) {
      //     return {
      //       ...lesson,
      //       is_liked: action.payload.is_liked,
      //       likes_count: action.payload.likes_count,
      //     };
      //   }
      //   return lesson;
      // });
    });
    builder.addCase(likeALesson.rejected, (state, action) => {
      // state.isLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(commentOnLesson.pending, (state) => {
      state.isCommenting = true;
    });
    builder.addCase(commentOnLesson.fulfilled, (state, action) => {
      state.isCommenting = false;
      state.success = true;

      //  find the lesson and update the comments
      const lesson = state.homeLessonVideos.find(
        (lesson) => lesson.id === Number(action.payload.lessonId)
      );
      const courseLesson = state.courseLessons.find(
        (lesson) => lesson.id === Number(action.payload.lessonId)
      );

      if (lesson) {
        lesson.comments_count = Number(lesson.comments_count) + 1;
      }

      if (courseLesson) {
        courseLesson.comments_count = Number(courseLesson.comments_count) + 1;
      }

      state.lessonComments = [
        {
          comment_id: action.payload?.id,
          author_name: action.payload?.author,
          author_email: action.payload?.email,
          author_avatar: action.payload?.avatar,
          content: action.payload?.content,
          likes: action.payload?.likes || 0,
          time_ago: action.payload?.time_ago || "Few seconds ago",
          date: action.payload?.date || "",
          is_current_user: action.payload?.is_current_user || false,
          is_liked: action.payload?.is_liked || false,
        },
        ...state.lessonComments,
      ];
    });
    builder.addCase(commentOnLesson.rejected, (state, action) => {
      state.isCommenting = false;
      state.error = action.payload as string;
    });
    builder.addCase(likeAComment.pending, (state) => {
      // state.isLoading = false;
    });
    builder.addCase(likeAComment.fulfilled, (state, action) => {
      // state.isLoading = false;
      state.success = true;

      const comment = state.lessonComments.find(
        (comment) =>
          Number(comment.comment_id) === Number(action.payload?.comment_id)
      );

      if (comment) {
        comment.likes = action.payload?.like_count;
        comment.is_liked = action.payload?.isLiked ? false : true;
      }
    });
    builder.addCase(likeAComment.rejected, (state, action) => {
      // state.isLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(getCourseLessons.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getCourseLessons.fulfilled, (state, action) => {
      state.isLoading = false;
      state.courseLessons = action.payload.videos;
    });
    builder.addCase(getCourseLessons.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(getLessonQuiz.pending, (state) => {
      state.isLoadingLessonQuiz = true;
    });
    builder.addCase(getLessonQuiz.fulfilled, (state, action) => {
      state.isLoadingLessonQuiz = false;
      state.lessonQuizQuestions = action.payload.questions;
    });
    builder.addCase(getLessonQuiz.rejected, (state, action) => {
      state.isLoadingLessonQuiz = false;
      state.error = action.payload as string;
    });
    builder.addCase(markLessonAsWatched.pending, (state) => {
      state.isMarkingLessonAsWatched = true;
    });
    builder.addCase(markLessonAsWatched.fulfilled, (state, action) => {
      state.isMarkingLessonAsWatched = false;
      state.success = true;
    });
    builder.addCase(markLessonAsWatched.rejected, (state, action) => {
      state.isMarkingLessonAsWatched = false;
      state.error = action.payload as string;
    });
    builder.addCase(submitQuiz.pending, (state) => {
      state.isSubmittingQuiz = true;
    });

    builder.addCase(submitQuiz.fulfilled, (state, action) => {
      state.isSubmittingQuiz = false;
      state.isQuizSubmitted = true;
      state.success = true;
      state.quizScore = action.payload;
    });
    builder.addCase(submitQuiz.rejected, (state, action) => {
      state.isSubmittingQuiz = false;
      state.error = action.payload as string;
    });
  },
});

export default lessonSlice.reducer;
export const { reset, resetHomeLessonVideos } = lessonSlice.actions;
