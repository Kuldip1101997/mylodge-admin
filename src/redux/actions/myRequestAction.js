import axios from "axios";
import { getMyRequest, getMyRequestSuccess, getMyRequestFail, updateMyRequestSuccess, deleteMyRequestSuccess } from "../slices/myRequestSlice";
import API from "@/utils";
// import { createAsyncThunk } from "@reduxjs/toolkit";

export const getWalletRequest = () => async (dispatch) => {
    try {
        dispatch(getMyRequest());

        const token = localStorage?.getItem("token") || "";
        // console.log(token)

        const { data } = await axios.get(
            `${API}/getWalletRequest`,
            {
                headers: { Authorization: `jwt ${token}` },
            }
        );

        // console.log(data);

        dispatch(getMyRequestSuccess(data.data));
    } catch (error) {
        dispatch(
            getMyRequestFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};

export const UpdateWalletStatus = (id) => async (dispatch) => {
    // console.log(id)
    // return
    try {
        dispatch(getMyRequest());
        const token = localStorage?.getItem("token") || "";
        // console.log(token)
        const reqdata = {
            request_id: id,
            status: "Completed"
        }
        const { data } = await axios.post(
            `${API}/UpdateWalletStatus`,
            reqdata,
            {
                headers: { Authorization: `jwt ${token}` },
            }
        );

        // console.log(data);

        dispatch(updateMyRequestSuccess(data.data));
    } catch (error) {
        dispatch(
            getMyRequestFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};

export const deleteWalletRequest = (id) => async (dispatch) => {
    // console.log(id)
    // return
    try {
        dispatch(getMyRequest());
        const token = localStorage?.getItem("token") || "";
        // console.log(token)
        const deleteData = {
            request_id: id,
        }
        const { data } = await axios.post(
            `${API}/deleteWalletRequest`,
            deleteData,
            {
                headers: { Authorization: `jwt ${token}` },
            }
        );

        // console.log(data);
        // data.data.id = id
        dispatch(deleteMyRequestSuccess(data.data));
    } catch (error) {
        dispatch(
            getMyRequestFail(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            )
        );
    }
};

// export const UpdateWalletStatus = createAsyncThunk(
//     'myRequest/updateMyRequestSuccess',
//     async ({ id }, thunkAPI) => {
//         const state = thunkAPI.getState()
//         const currentStatus = state.wallet.statusUpdateSuccess;
//         console.log('Current wallet status:', currentStatus);
//         return
//         try {
//             dispatch(getMyRequest());
//             const token = localStorage?.getItem("token") || "";
//             console.log(token)
//             const reqdata = {
//                 request_id: id,
//                 status: "Completed"
//             }
//             const { data } = await axios.post(
//                 `${API}/UpdateWalletStatus`,
//                 reqdata,
//                 {
//                     headers: { Authorization: `jwt ${token}` },
//                 }
//             );

//             console.log(data);

//             dispatch(updateMyRequestSuccess(data.data));
//         } catch (error) {
//             dispatch(
//                 getMyRequestFail(
//                     error.response && error.response.data.message
//                         ? error.response.data.message
//                         : error.message
//                 )
//             );
//         }
//     }
// );