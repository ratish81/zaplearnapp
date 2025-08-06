import {
  Course,
  CourseDetails,
  CourseReview,
  MyLearningCourse,
  TrendingCourse,
} from "@/types/courses";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import courseService from "./courses.service";

const initialState = {
  trendingCourses: [] as TrendingCourse[],
  allCourses: [] as Course[],
  courseDetails: {} as CourseDetails,
  myLearningCourses: [] as MyLearningCourse[],
  courseReviews: [] as CourseReview[],
  isLoadingAllCourses: false,
  isLoading: false,
  isLoadingTrendingCourses: false,
  isLoadingMyLearningCourses: false,
  isLoadingCourseDetails: false,
  isLoadingCourseReviews: false,
  error: null as string | null,
  success: false,
  isLoadingCreateCourseReview: false,
  isCreateCourseReviewSuccess: false,
};

export const getTrendingCourses = createAsyncThunk(
  "courses/getTrendingCourses",
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.getTrendingCourses(
        state.auth.user.token
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getMyLearningCourses = createAsyncThunk(
  "courses/getMyLearningCourses",
  async (
    {
      page,
      per_page,
      search,
    }: { page: number; per_page: number; search: string | undefined },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.getMyLearningCourses(
        state.auth.user.token,
        page,
        per_page,
        search
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getAllCourses = createAsyncThunk(
  "courses/getAllCourses",
  async (
    { search }: { search: string | undefined },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.getAllCourses(
        state.auth.user.token,
        search
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getCourseDetails = createAsyncThunk(
  "courses/getCourseDetails",
  async (courseId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.getCourseDetails(
        state.auth.user.token,
        courseId
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const enrollCourse = createAsyncThunk(
  "courses/enrollCourse",
  async (courseId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.enrollCourse(
        state.auth.user.token,
        courseId
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getCourseReviews = createAsyncThunk(
  "courses/getCourseReviews",
  async (courseId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.getCourseReviews(
        state.auth.user.token,
        courseId
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const createCourseReview = createAsyncThunk(
  "courses/createCourseReview",
  async (
    {
      courseId,
      feedback,
      rating,
    }: { courseId: string; feedback: string; rating: number },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: { user: { token: string } } };
      const response = await courseService.createCourseReview(
        state.auth.user.token,
        courseId,
        feedback,
        rating
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.error = null;
      state.success = false;
      state.isLoadingCreateCourseReview = false;
      state.isCreateCourseReviewSuccess = false;
      state.isLoadingAllCourses = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getTrendingCourses.pending, (state) => {
      state.isLoadingTrendingCourses = true;
    });
    builder.addCase(getTrendingCourses.fulfilled, (state, action) => {
      state.isLoadingTrendingCourses = false;
      state.trendingCourses = action.payload?.trending_courses;
    });
    builder.addCase(getTrendingCourses.rejected, (state, action) => {
      state.isLoadingTrendingCourses = false;
      state.error = action.payload as string;
    });
    builder.addCase(getMyLearningCourses.pending, (state) => {
      state.isLoadingMyLearningCourses = true;
    });
    builder.addCase(getMyLearningCourses.fulfilled, (state, action) => {
      state.isLoadingMyLearningCourses = false;
      state.myLearningCourses = action.payload?.courses;
    });
    builder.addCase(getMyLearningCourses.rejected, (state, action) => {
      state.isLoadingMyLearningCourses = false;
      state.error = action.payload as string;
    });
    builder.addCase(getAllCourses.pending, (state) => {
      state.isLoadingAllCourses = true;
    });
    builder.addCase(getAllCourses.fulfilled, (state, action) => {
      state.isLoadingAllCourses = false;
      state.allCourses = action.payload;
    });
    builder.addCase(getAllCourses.rejected, (state, action) => {
      state.isLoadingAllCourses = false;
      state.error = action.payload as string;
    });
    builder.addCase(getCourseDetails.pending, (state) => {
      state.isLoadingCourseDetails = true;
    });
    builder.addCase(getCourseDetails.fulfilled, (state, action) => {
      state.isLoadingCourseDetails = false;
      state.courseDetails = action.payload as CourseDetails;
    });
    builder.addCase(getCourseDetails.rejected, (state, action) => {
      state.isLoadingCourseDetails = false;
      state.error = action.payload as string;
    });
    builder.addCase(enrollCourse.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(enrollCourse.fulfilled, (state) => {
      state.isLoading = false;
      state.success = true;
      state.courseDetails = {
        ...state.courseDetails,
        enrolled: true,
      };
    });
    builder.addCase(enrollCourse.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    builder.addCase(getCourseReviews.pending, (state) => {
      state.isLoadingCourseReviews = true;
    });
    builder.addCase(getCourseReviews.fulfilled, (state, action) => {
      state.isLoadingCourseReviews = false;
      state.courseReviews = action.payload?.reviews;
    });
    builder.addCase(getCourseReviews.rejected, (state, action) => {
      state.isLoadingCourseReviews = false;
      state.error = action.payload as string;
    });
    builder.addCase(createCourseReview.pending, (state) => {
      state.isLoadingCreateCourseReview = true;
    });
    builder.addCase(createCourseReview.fulfilled, (state, action) => {
      state.isLoadingCreateCourseReview = false;
      state.isCreateCourseReviewSuccess = true;
      state.courseDetails = {
        ...state.courseDetails,
        rating:
          state.courseDetails.reviews_count > 0
            ? (state.courseDetails.rating + action.payload?.rating) / 2
            : action.payload?.rating,
        likes: state.courseDetails.likes + 1,
        reviews_count: state.courseDetails.reviews_count + 1,
      };
    });
    builder.addCase(createCourseReview.rejected, (state, action) => {
      state.isLoadingCreateCourseReview = false;
      state.error = action.payload as string;
    });
  },
});

export default coursesSlice.reducer;
export const { reset } = coursesSlice.actions;
