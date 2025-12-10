import axios from "axios";
import { getTenantRequest, getTenantSuccess, getTenantFail } from "../slices/tenantSlice";
import API from "@/utils";

export const getTenants = (page = 1, limit = 10, search = "",) => async (dispatch) => {
    try {
        dispatch(getTenantRequest());

        const encodedSearch = search ? encodeURIComponent(search) : "";
        // const encodedDate = date ? encodeURIComponent(date) : "";

        const { data } = await axios.get(
            `${API}/getUser/TANANT?page=${page}&limit=${limit}${encodedSearch ? `&search=${encodedSearch}` : ""}`
        );

        // console.log(data);

        dispatch(getTenantSuccess(data.data));
    } catch (error) {
        dispatch(
            getTenantFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};