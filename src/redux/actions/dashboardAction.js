import axios from "axios";
import { fetchDashboardFail } from "../slices/dashboardSlice";
import { fetchDashboardSuccess } from "../slices/dashboardSlice";
import { fetchDashboardRequest } from "../slices/dashboardSlice";
import API from "@/utils";

export const fetchDashboardData = () => async (dispatch) => {
  try {
    dispatch(fetchDashboardRequest());

    const token = localStorage.getItem('token');
    const headers = {
      'Authorization': `Bearer ${token}`
    };

    // Fetch stats data first
    const statsResponse = await axios.get(`${API}/stats`, { headers });
    const statsData = statsResponse.data;

    // console.log("statsData", statsData);

    // Initialize with default chart data
    let chartData = { success: true, data: [] };

    // Try to fetch chart data
    try {
      const chartResponse = await axios.get(`${API}/users-chart`, { headers });
      chartData = chartResponse.data;
      // console.log("chartData", chartData);
    } catch (chartError) {
      console.warn("Chart data fetch failed:", chartError);
    }

    if (statsData.status) {
      // console.log("Stats data before dispatch:", statsData.data);
      // console.log("Chart data before dispatch:", chartData.data);

      dispatch(fetchDashboardSuccess({
        dashboardData: statsData.data,
        chartData: chartData.data || []
      }));
    } else {
      // console.log("Stats data failed:", statsData);
      dispatch(fetchDashboardFail("Failed to fetch stats data"));
    }

  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    dispatch(fetchDashboardFail(
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message
    ));
  }
};