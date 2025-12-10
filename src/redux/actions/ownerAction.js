import axios from "axios";
import { getOwnerRequest, getOwnerSuccess, getOwnerFail } from "../slices/ownerSlice";
import API from "@/utils";

export const getOwners = (page = 1, limit = 10, search = "",) => async (dispatch) => {
    try {
        dispatch(getOwnerRequest());

        const encodedSearch = search ? encodeURIComponent(search) : "";
        // const encodedDate = date ? encodeURIComponent(date) : "";

        const { data } = await axios.get(
            `${API}/getUser/OWNER?page=${page}&limit=${limit}${encodedSearch ? `&search=${encodedSearch}` : ""}`
        );

        // console.log(data);

        dispatch(getOwnerSuccess(data.data));
    } catch (error) {
        dispatch(
            getOwnerFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};