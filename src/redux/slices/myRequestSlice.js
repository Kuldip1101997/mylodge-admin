import { createSlice } from "@reduxjs/toolkit";

const myRequestSlice = createSlice({
    name: "myRequest",
    initialState: {
        loading: false,
        data: [],
        // pagination: {
        //     currentPage: 1,
        //     totalPages: 1,
        //     totalItems: 0,
        //     itemsPerPage: 15
        // },
        error: null,
    },
    reducers: {
        getMyRequest: (state) => {
            state.loading = true;
        },
        getMyRequestSuccess: (state, action) => {
            // console.log(action)
            state.loading = false;
            state.data = action.payload;
            // state.pagination = action.payload.pagination || state.pagination;
        },
        updateMyRequestSuccess: (state, action) => {
            // console.log(action)
            // console.log(state.data)
            state.loading = false;

            // const d = state.data.find((f) => f._id === action.payload._id)
            // console.log(d);

            state.data = state.data.map(t =>
                t._id === action.payload._id ? { ...t, status: action.payload.status } : t
            );;
            // state.pagination = action.payload.pagination || state.pagination;
        },
        deleteMyRequestSuccess: (state, action) => {
            // console.log(action)
            state.loading = false;
            // state.data = action.payload;
            state.data = state.data.filter(t =>
                t._id !== action.payload._id
            );;
            // state.pagination = action.payload.pagination || state.pagination;
        },
        getMyRequestFail: (state, action) => {
            state.loading = false;

            state.error = action.payload;
        },
        clearMyRequestError: (state) => {
            state.error = null;
        },
    },

});

export const {
    getMyRequest,
    getMyRequestSuccess,
    getMyRequestFail,
    clearMyRequestError,
    updateMyRequestSuccess,
    deleteMyRequestSuccess,
} = myRequestSlice.actions;

export default myRequestSlice.reducer;