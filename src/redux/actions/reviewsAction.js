import API from "@/utils";
import { getReviewFail, getReviewRequest, getReviewSuccess } from "../slices/reviewSlice";
import axios from "axios";

export const fetchReviews = (page = 1, limit = 5, search = "", dateFilter = "") => async (dispatch) => {
  try {
    dispatch(getReviewRequest());

    let url = `${API}/getReview?page=${page}&limit=${limit}`;

    if (search && search.trim() !== "") {
      url += `&search=${encodeURIComponent(search.trim())}`;
    }

    // Add date filter if provided
    if (dateFilter && dateFilter.trim() !== "") {
      url += `&date=${encodeURIComponent(dateFilter.trim())}`;
    }

    const { data } = await axios.get(url);

    // console.log('review data', data);
    dispatch(getReviewSuccess(data.data));
  } catch (error) {
    dispatch(
      getReviewFail(
        error.response?.data?.message || "Failed to fetch reviews"
      )
    );
  }
};
