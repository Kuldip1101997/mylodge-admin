import axios from "axios";
import { getPropertyRequest, getPropertySuccess, getPropertyFail, getSinglePropertySuccess } from "../slices/propertyManagementSlice";
import API from "@/utils";

export const getPropertyByAdmin = (page = 1, limit = 10, search = "",) => async (dispatch) => {
    try {
        dispatch(getPropertyRequest());

        const encodedSearch = search ? encodeURIComponent(search) : "";
        // const encodedDate = date ? encodeURIComponent(date) : "";

        const { data } = await axios.get(
            `${API}/getPropertyByAdmin?page=${page}&limit=${limit}${encodedSearch ? `&search=${encodedSearch}` : ""}`
        );

        // console.log(data);

        dispatch(getPropertySuccess(data.data));
    } catch (error) {
        dispatch(
            getPropertyFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};

export const getSinglePropertyByAdmin = (slug) => async (dispatch) => {
    try {
        dispatch(getPropertyRequest());



        const { data } = await axios.get(
            `${API}/getPropertyById/${slug}`
        );

        // console.log(data);

        dispatch(getSinglePropertySuccess(data.data));
    } catch (error) {
        dispatch(
            getPropertyFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};