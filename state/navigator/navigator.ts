import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedTab: "home",
};

const navigatorSlice = createSlice({
  name: "navigator",
  initialState,
  reducers: {
    setSelectedTab: (state, action) => {
      state.selectedTab = action.payload;
    },
  },
});

export const { setSelectedTab } = navigatorSlice.actions;
export default navigatorSlice.reducer;
