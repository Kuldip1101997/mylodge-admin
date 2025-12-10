
import axios from "axios";
import { loginFail, loginRequest, loginSuccess } from "../slices/userSlice";
import API from "@/utils";


export const login = (username, password) => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await axios.post(`${API}/login`, { username, password });
    // console.log("++++++++", data)
    if (data.status) {
      // console.log("User data from API:", data.data);
      localStorage.setItem('token', data.data.token)
      localStorage.setItem('userDetail', JSON.stringify(data.data))
      dispatch(loginSuccess({ user: data.data }));
    } else {
      dispatch(loginFail("Invalid credentials"));
    }
  } catch (error) {
    dispatch(loginFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};
