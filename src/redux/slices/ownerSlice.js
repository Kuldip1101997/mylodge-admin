import { createSlice } from "@reduxjs/toolkit";

const ownerSlice = createSlice({
    name: "tenant",
    initialState: {
        loading: false,
        users: [],
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            itemsPerPage: 15
        },
        error: null,
    },
    reducers: {
        getOwnerRequest: (state) => {
            state.loading = true;
        },
        getOwnerSuccess: (state, action) => {
            state.loading = false;
            state.users = action.payload.users;
            state.pagination = action.payload.pagination || state.pagination;
        },
        getOwnerFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearOwnerError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getOwnerRequest,
    getOwnerSuccess,
    getOwnerFail,
    clearOwnerError,
} = ownerSlice.actions;

export default ownerSlice.reducer;