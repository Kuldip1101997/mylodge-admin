import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notification",
  initialState: {
    loading: false,
    notificationLoading: false, 
    users: [], 
    notifications: [], 
    notificationDetail: null, 
    pagination: {
      total: 0,
      page: 1,
      pages: 1
    },
    error: null,
    notificationError: null, 
    message: null,
    notificationSuccess: null, 
  },
  reducers: {
   
    fetchUsersRequest: (state) => {
      state.loading = true;
    },
    fetchUsersSuccess: (state, action) => {
      state.loading = false;
  state.users = action.payload.users;
  state.pagination = action.payload.pagination;
  state.error = null;
    },
    fetchUsersFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    
    sendNotificationRequest: (state) => {
      state.notificationLoading = true; 
      state.notificationError = null;
      state.notificationSuccess = null;
    },
    sendNotificationSuccess: (state, action) => {
      state.notificationLoading = false; 
      state.notificationSuccess = action.payload.message;
      state.notificationError = null;
      
     
      if (action.payload.notification) {
        state.notifications = [action.payload.notification, ...state.notifications];
      }
    },
    sendNotificationFail: (state, action) => {
      state.notificationLoading = false; 
      state.notificationError = action.payload;
      state.notificationSuccess = null;
    },

 
    fetchNotificationsRequest: (state) => {
      state.loading = true;
    },
    fetchNotificationsSuccess: (state, action) => {
      state.loading = false;
      state.notifications = action.payload.data;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    fetchNotificationsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    
    fetchNotificationDetailRequest: (state) => {
      state.loading = true;
    },
    fetchNotificationDetailSuccess: (state, action) => {
      state.loading = false;
      state.notificationDetail = action.payload;
      state.error = null;
    },
    fetchNotificationDetailFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

  
    clearErrors: (state) => {
      state.error = null;
      state.notificationError = null;
    },
    clearMessages: (state) => {
      state.message = null;
      state.notificationSuccess = null;
    },
  },
});

export const {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFail,
  sendNotificationRequest,
  sendNotificationSuccess,
  sendNotificationFail,
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFail,
  fetchNotificationDetailRequest,
  fetchNotificationDetailSuccess,
  fetchNotificationDetailFail,
  clearErrors,
  clearMessages,
} = notificationSlice.actions;

export default notificationSlice.reducer;