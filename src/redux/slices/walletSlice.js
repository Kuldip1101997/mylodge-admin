import { createSlice } from "@reduxjs/toolkit";

const walletSlice = createSlice({
    name: "wallet",
    initialState: {
        loading: false,
        data: [],
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            itemsPerPage: 15
        },
        error: null,
    },
    reducers: {
        getWalletRequest: (state) => {
            state.loading = true;
        },
        getWalletSuccess: (state, action) => {
            // console.log(action)
            state.loading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination || state.pagination;
        },
        getWalletFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearWalletError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getWalletRequest,
    getWalletSuccess,
    getWalletFail,
    clearWalletError,
} = walletSlice.actions;

export default walletSlice.reducer;