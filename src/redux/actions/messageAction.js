import axios from "axios";
import { getMessagesFail, getMessagesRequest, getMessagesSuccess } from "../slices/messageSlice";
import API from "@/utils";

export const getMessages = (page = 1, limit = 10, search = "", date = "") => async (dispatch) => {
  try {
    dispatch(getMessagesRequest());
    
    const encodedSearch = search ? encodeURIComponent(search) : "";
    const encodedDate = date ? encodeURIComponent(date) : "";
    
    const { data } = await axios.get(
      `${API}/getmessage?page=${page}&limit=${limit}${
        encodedSearch ? `&search=${encodedSearch}` : ""
      }${
        encodedDate ? `&date=${encodedDate}` : ""
      }`
    );
    
    dispatch(getMessagesSuccess(data));
  } catch (error) {
    dispatch(
      getMessagesFail(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      )
    );
  }
};