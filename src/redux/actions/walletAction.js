import axios from "axios";
import { getWalletRequest, getWalletSuccess, getWalletFail } from "../slices/walletSlice";
import API from "@/utils";

export const getTransaction = (page = 1, limit = 10) => async (dispatch) => {
    try {
        dispatch(getWalletRequest());
        // const encodedSearch = search ? encodeURIComponent(search) : "";
        // const encodedDate = date ? encodeURIComponent(date) : "";
        const token = localStorage?.getItem("token") || "";
        // console.log(token)

        const { data } = await axios.get(
            `${API}/getTransaction?page=${page}&limit=${limit}`,
            {
                headers: { Authorization: `jwt ${token}` },
            }
        );

        // ${encodedSearch ? `&search=${encodedSearch}` : ""}

        // console.log(data);

        dispatch(getWalletSuccess(data.data));
    } catch (error) {
        dispatch(
            getWalletFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};