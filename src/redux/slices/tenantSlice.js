import { createSlice } from "@reduxjs/toolkit";

const tenantSlice = createSlice({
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
        getTenantRequest: (state) => {
            state.loading = true;
        },
        getTenantSuccess: (state, action) => {
            state.loading = false;
            state.users = action.payload.users;
            state.pagination = action.payload.pagination || state.pagination;
        },
        getTenantFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearTenantError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getTenantRequest,
    getTenantSuccess,
    getTenantFail,
    clearTenantError,
} = tenantSlice.actions;

export default tenantSlice.reducer;