import { createSlice } from "@reduxjs/toolkit";

const helpSlice = createSlice({
  name: "help",
  initialState: {
    savedCategories: []
  },
  reducers: {
    toggleSavedCategory: (state, action) => {
      const name = action.payload;

      if (state.savedCategories.includes(name)) {
        state.savedCategories = state.savedCategories.filter(
          item => item !== name
        );
      } else {
        state.savedCategories.push(name);
      }
    }
  }
});

export const { toggleSavedCategory } = helpSlice.actions;

export default helpSlice.reducer;