import axios from "axios";
import {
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
} from "../slices/notificationSlice";
import API from "@/utils";


export const fetchUsers = (userType = "", page = 1, limit = 15, search = "") => async (dispatch) => {
  try {
    dispatch(fetchUsersRequest());
    const { data } = await axios.get(
      `${API}/getuser?userType=${userType}&page=${page}&limit=${limit}&search=${search}`
    );

    if (data.success) {
      dispatch(fetchUsersSuccess({
        users: data.data,
        pagination: data.pagination
      }));
    } else {
      dispatch(fetchUsersFail(data.message || "Failed to load users"));
    }
  } catch (error) {
    dispatch(fetchUsersFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};


export const sendNotificationToAll = (notificationData) => async (dispatch) => {
  try {
    dispatch(sendNotificationRequest());

    const { data } = await axios.post(`${API}/sendToAllNotification`, notificationData);
    // console.log('notification to all data', data);

    if (data.success) {
      dispatch(sendNotificationSuccess({
        message: data.message,
        notification: data.notification
      }));
      return Promise.resolve(data);
    } else {
      dispatch(sendNotificationFail(data.message || "Error while sending notification to all users"));
      return Promise.reject(data.message);
    }
  } catch (error) {
    const errorMessage = error.response && error.response.data.message
      ? error.response.data.message
      : error.message;
    dispatch(sendNotificationFail(errorMessage));
    return Promise.reject(errorMessage);
  }
};



export const sendNotification = (notificationData) => async (dispatch) => {
  try {
    dispatch(sendNotificationRequest());

    const { data } = await axios.post(`${API}/send`, notificationData);
    // console.log('notification data',data)
    if (data.success) {
      dispatch(sendNotificationSuccess({
        message: data.message,
        notification: data.notification
      }));
    } else {
      dispatch(sendNotificationFail(data.message || "Error while sending notification"));
    }
  } catch (error) {
    dispatch(sendNotificationFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};



export const fetchNotifications = (page = 1, limit = 10) => async (dispatch) => {
  try {
    dispatch(fetchNotificationsRequest());

    const { data } = await axios.get(`${API}/notifications/history?page=${page}&limit=${limit}`);

    if (data.success) {
      dispatch(fetchNotificationsSuccess({
        data: data.data,
        pagination: data.pagination
      }));
    } else {
      dispatch(fetchNotificationsFail(data.message || "Notification history loading fail"));
    }
  } catch (error) {
    dispatch(fetchNotificationsFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};


export const fetchNotificationDetail = (id) => async (dispatch) => {
  try {
    dispatch(fetchNotificationDetailRequest());

    const { data } = await axios.get(`${API}/notifications/detail/${id}`);

    if (data.success) {
      dispatch(fetchNotificationDetailSuccess(data.data));
    } else {
      dispatch(fetchNotificationDetailFail(data.message || "Error to load Notification detail"));
    }
  } catch (error) {
    dispatch(fetchNotificationDetailFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};

export const sendNotificationToOwners = (notificationData) => async (dispatch) => {
  try {
    dispatch(sendNotificationRequest());

    const { data } = await axios.post(`${API}/sendtoownernotification`, notificationData);
    // console.log('notification to owners data', data);

    if (data.success) {
      dispatch(sendNotificationSuccess({
        message: data.message,
        notification: data.notification
      }));
      return Promise.resolve(data);
    } else {
      dispatch(sendNotificationFail(data.message || "Error while sending notification to owners"));
      return Promise.reject(data.message);
    }
  } catch (error) {
    const errorMessage = error.response && error.response.data.message
      ? error.response.data.message
      : error.message;
    dispatch(sendNotificationFail(errorMessage));
    return Promise.reject(errorMessage);
  }
};

export const sendNotificationToTenants = (notificationData) => async (dispatch) => {
  try {
    dispatch(sendNotificationRequest());

    const { data } = await axios.post(`${API}/sendtotenantsnotification`, notificationData);
    // console.log('notification to tenants data', data);

    if (data.success) {
      dispatch(sendNotificationSuccess({
        message: data.message,
        notification: data.notification
      }));
      return Promise.resolve(data);
    } else {
      dispatch(sendNotificationFail(data.message || "Error while sending notification to tenants"));
      return Promise.reject(data.message);
    }
  } catch (error) {
    const errorMessage = error.response && error.response.data.message
      ? error.response.data.message
      : error.message;
    dispatch(sendNotificationFail(errorMessage));
    return Promise.reject(errorMessage);
  }
};