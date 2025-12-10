import { createSlice } from "@reduxjs/toolkit";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    loading: false,
    dashboardData: {
      totalTenant: 0,
      totalOwner: 0,
      totalTransactions: 0,
      commissionReport: 0,
      tenantGrowth: 0,
      ownerGrowth: 0,
      transactionGrowth: 0
    },
    chartData: [],
    error: null,
  },
  reducers: {
    fetchDashboardRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDashboardSuccess: (state, action) => {
      // console.log("Dashboard slice - payload received:", action.payload);
      state.loading = false;
      state.error = null;
      // Properly destructure and assign the data
      const { dashboardData, chartData } = action.payload;
      state.dashboardData = {
        totalTenant: dashboardData.totalTenant || 0,
        totalOwner: dashboardData.totalOwner || 0,
        totalTransactions: dashboardData.totalTransactions || 0,
        commissionReport: dashboardData.commissionReport || 0,
        tenantGrowth: dashboardData.tenantGrowth || 0,
        ownerGrowth: dashboardData.ownerGrowth || 0,
        transactionGrowth: dashboardData.transactionGrowth || 0
      };
      state.chartData = chartData || [];
      // console.log("Dashboard slice - state updated:", state.dashboardData);
    },
    fetchDashboardFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearDashboardErrors: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchDashboardRequest,
  fetchDashboardSuccess,
  fetchDashboardFail,
  clearDashboardErrors
} = dashboardSlice.actions;

export default dashboardSlice.reducer;