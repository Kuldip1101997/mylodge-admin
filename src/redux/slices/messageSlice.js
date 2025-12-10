import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
  name: "messages",
  initialState: {
    loading: false,
    messages: [],
    pagination: {
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage: 15
    },
    error: null,
  },
  reducers: {
    getMessagesRequest: (state) => {
      state.loading = true;
    },
    getMessagesSuccess: (state, action) => {
      state.loading = false;
      state.messages = action.payload.messages;
      state.pagination = action.payload.pagination || state.pagination;
    },
    getMessagesFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearMessagesError: (state) => {
      state.error = null;
    },
  },
});

export const {
  getMessagesRequest,
  getMessagesSuccess,
  getMessagesFail,
  clearMessagesError,
} = messageSlice.actions;

export default messageSlice.reducer;
