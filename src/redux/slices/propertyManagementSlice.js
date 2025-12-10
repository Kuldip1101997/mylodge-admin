import { createSlice } from "@reduxjs/toolkit";

const propertyManagementSlice = createSlice({
    name: "userManagement",
    initialState: {
        loading: false,
        properties: [],
        single_property: {},
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            itemsPerPage: 15
        },
        error: null,
    },
    reducers: {
        getPropertyRequest: (state) => {
            state.loading = true;
        },
        getPropertySuccess: (state, action) => {
            state.loading = false;
            state.properties = action.payload.properties;
            state.pagination = action.payload.pagination || state.pagination;
        },
        getSinglePropertySuccess: (state, action) => {
            state.loading = false;
            state.single_property = action.payload;
        },
        getPropertyFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearPropertyError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getPropertyRequest,
    getPropertySuccess,
    getPropertyFail,
    clearPropertyError,
    getSinglePropertySuccess,
} = propertyManagementSlice.actions;

export default propertyManagementSlice.reducer;