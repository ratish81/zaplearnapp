import { configureStore } from "@reduxjs/toolkit";
import assignmentsSlice from "./assignments/assignments.slice";
import authSlice from "./auth/auth.slice";
import certificateSlice from "./certificates/certificate.slice";
import coursesSlice from "./courses/courses.slice";
import interestsSlice from "./interests/interests.slice";
import lessonSlice from "./lessons/lesson.slice";
import navigatorSlice from "./navigator/navigator";
import profileSlice from "./profile/profile.slice";
import themeSlice from "./theme/theme.slice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    assignments: assignmentsSlice,
    interests: interestsSlice,
    profile: profileSlice,
    lessons: lessonSlice,
    courses: coursesSlice,
    theme: themeSlice,
    certificates: certificateSlice,
    navigator: navigatorSlice,
  },
});
