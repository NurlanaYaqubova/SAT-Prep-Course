import type { PayloadAction } from "./../../../node_modules/@reduxjs/toolkit/src/createAction";
import { createSlice } from "@reduxjs/toolkit";
import type { Filters } from "../../types/course";

interface CoursesState {
  filters: Filters;
}

const initialState: CoursesState = {
  filters: {
    priceType: null,
    instructor: null,
    level: null,
    title: null,
    duration: null,
    searchQuery: "",
  },
};

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Filters>) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = initialState.filters;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.filters.searchQuery = action.payload;
    },
  },
});

export const { setFilters, clearFilters, setSearchQuery } =
  coursesSlice.actions;
export default coursesSlice.reducer;
