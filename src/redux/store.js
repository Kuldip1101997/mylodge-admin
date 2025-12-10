import { configureStore } from "@reduxjs/toolkit";
import userReducer from './slices/userSlice'
import notificationReducer from './slices/notificationSlice'
import reviewReducer from './slices/reviewSlice'
import messageReducer from './slices/messageSlice'
import dashboardReducer from "./slices/dashboardSlice";
import tenantReducer from './slices/tenantSlice'
import ownerReducer from './slices/ownerSlice'
import propertyManagementReducer from './slices/propertyManagementSlice'
import walletSliceReducer from './slices/walletSlice'
import myRequestSliceReducer from './slices/myRequestSlice'
export const store = configureStore({
  reducer: {
    user: userReducer,
    notification: notificationReducer,
    review: reviewReducer,
    messages: messageReducer,
    dashboard: dashboardReducer,
    tenants: tenantReducer,
    owners: ownerReducer,
    propertyManagements: propertyManagementReducer,
    wallets: walletSliceReducer,
    myRequests: myRequestSliceReducer,
  },
});

