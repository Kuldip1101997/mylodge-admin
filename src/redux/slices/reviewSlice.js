import { createSlice } from "@reduxjs/toolkit";

const reviewSlice = createSlice({
  name: "review",
  initialState: {
    loading: false,
    reviews: [],
    pagination: {
      total: 0,
      page: 1,
      pages: 0
    },
    error: null,
  },
  reducers: {
    getReviewRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    getReviewSuccess: (state, action) => {
      state.loading = false;
      state.reviews = action.payload.reviews;
      state.pagination = action.payload.pagination;
    },
    getReviewFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearReviewErrors: (state) => {
      state.error = null;
    },
  },
});

export const {
  getReviewRequest,
  getReviewSuccess,
  getReviewFail,
  clearReviewErrors,
} = reviewSlice.actions;

export default reviewSlice.reducer;