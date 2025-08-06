import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Appearance } from "react-native";

type ThemeState = {
  mode: "light" | "dark";
};

const initialState: ThemeState = {
  mode: Appearance.getColorScheme() ?? "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.mode = action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
