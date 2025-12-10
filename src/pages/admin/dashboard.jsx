"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Users,
  Home,
  CreditCard,
  BarChart
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Sidebar from "@/components/sidebar";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "@/redux/actions/dashboardAction";





const data = [
  { name: "08-07-2024", users: 50 },
  { name: "09-07-2024", users: 80 },
  { name: "10-07-2024", users: 110 },
  { name: "11-07-2024", users: 90 },
  { name: "12-07-2024", users: 150 },
  { name: "13-07-2024", users: 250 },
  { name: "14-07-2024", users: 180 },
  { name: "15-07-2024", users: 220 },
  { name: "16-07-2024", users: 290 },
  { name: "17-07-2024", users: 320 },
  { name: "18-07-2024", users: 350 },
  { name: "19-07-2024", users: 250 },
  { name: "20-07-2024", users: 300 },
  { name: "21-07-2024", users: 290 },
  { name: "22-07-2024", users: 320 },
  { name: "23-07-2024", users: 280 },
  { name: "24-07-2024", users: 300 },
];

export default function Dashboard() {

  const dispatch = useDispatch();
  const userState = useSelector((state) => state.user);
  const dashboardState = useSelector((state) => state.dashboard);

  const { user, isAuthenticated } = userState;
  const { loading, dashboardData, chartData, error } = dashboardState;



  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);








  // console.log("Redux user state:", userState);
  const sidebarWidth = "240px";


  return (
    <div className="flex">
      <Sidebar />
      <div
        className="flex-1 overflow-y-auto bg-gray-50 p-6 min-h-screen"
        style={{ marginLeft: sidebarWidth }}
      >
        {/* Header */}
        <div className="mb-6 flex bg-white p-4 rounded-lg shadow-sm items-center justify-between">
          <h1 className="text-2xl text-gray-700 font-bold">Dashboard</h1>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">{user ? user.username : "Guest"}</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="h-10 w-10 rounded-full overflow-hidden">
              {user && user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg"
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <div className="rounded-lg bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700 font-medium">Total Tenant</span>
              <Users className="h-5 w-5 rounded-md bg-blue-100 p-1 text-blue-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl text-gray-600 font-bold">
                {loading ? "Loading..." : dashboardData?.totalTenant || 0}
              </div>
              <div className="mt-2 flex items-center text-xs text-green-600">
                <ArrowUpRight className="mr-1 h-3 w-3" />
                <span className="font-medium">{dashboardData?.tenantGrowth || 0}% Up</span>
                <span className="ml-1 text-gray-500">from yesterday</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Total Owner</span>
              <Home className="h-5 w-5 rounded-md bg-amber-100 p-1 text-amber-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl text-gray-700 font-bold">
                {loading ? "Loading..." : dashboardData?.totalOwner || 0}
              </div>
              <div className="mt-2 flex items-center text-xs text-green-600">
                <ArrowUpRight className="mr-1 h-3 w-3" />
                <span className="font-medium">{dashboardData?.ownerGrowth || 0}% Up</span>
                <span className="ml-1 text-gray-500">from past week</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700 font-medium">Total transactions</span>
              <CreditCard className="h-5 w-5 rounded-md bg-green-100 p-1 text-green-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl  text-gray-700 font-bold">XOF:89,000</div>
              <div className="mt-2 flex items-center text-xs text-red-600">
                <ArrowDownRight className="mr-1 h-3 w-3" />
                <span className="font-medium">4.3% Down</span>
                <span className="ml-1 text-gray-500">from yesterday</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Commission Report</span>
              <BarChart className="h-5 w-5 rounded-md bg-rose-100 p-1 text-rose-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl text-gray-700 font-bold">12599</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="rounded-lg bg-white p-6 shadow-md mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-700 font-semibold">Total user</h2>
            {/* <select className="rounded-md border border-gray-500 text-gray-600 px-3 py-1">
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>   */}
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData && chartData.length > 0 ? chartData : data}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4355E7" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4355E7" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                  }}
                  formatter={(value) => [`${value} users`, "Total"]}
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="#4355E7"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                  activeDot={{ r: 6, fill: "#4355E7", stroke: "#fff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pagination */}
        <div className="text-sm text-gray-500 mb-6">
          Showing 1-30 of 78
        </div>
      </div>
    </div>
  );
}