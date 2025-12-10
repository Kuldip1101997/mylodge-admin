import React, { useEffect, useState } from "react";
import { Filter, Search, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import Sidebar from "@/components/sidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  sendNotification,
  sendNotificationToAll,
  sendNotificationToOwners,
  sendNotificationToTenants
} from "@/redux/actions/notificationAction";
import { clearErrors, clearMessages } from "@/redux/slices/userSlice";


export default function NotificationPage() {

  const dispatch = useDispatch();
  const {
    users,
    loading,
    error,
    notificationSuccess,
    notificationError,
    notificationLoading,
    pagination,
  } = useSelector((state) => state.notification);

  const [notificationText, setNotificationText] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [sortColumn, setSortColumn] = useState("username");
  const [sortDirection, setSortDirection] = useState("asc");
  const [userType, setUserType] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [sendingToSelected, setSendingToSelected] = useState(false);
  const [sendingToAll, setSendingToAll] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(15);
  const [searchQuery, setSearchQuery] = useState("");



  useEffect(() => {
    if (notificationSuccess || notificationError) {
      const timer = setTimeout(() => {
        dispatch(clearMessages());
        dispatch(clearErrors());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [notificationSuccess, notificationError, dispatch]);

  useEffect(() => {

    dispatch(fetchUsers(userType, searchQuery ? 1 : currentPage, usersPerPage, searchQuery));
    console.log(users)
  }, [dispatch, userType, currentPage, usersPerPage, searchQuery]);





  const sortedUsers = [...(users || [])].sort((a, b) => {
    let valueA, valueB;

    if (sortColumn === "username") {
      valueA = a.username?.toLowerCase() || ""; // Changed from a.name to a.username
      valueB = b.username?.toLowerCase() || ""; // Changed from b.name to b.username
    } else if (sortColumn === "type") {
      valueA = a.type?.toLowerCase() || ""; // Changed from a.userType to a.type
      valueB = b.type?.toLowerCase() || ""; // Changed from b.userType to b.type
    } else {
      valueA = a[sortColumn]?.toLowerCase() || "";
      valueB = b[sortColumn]?.toLowerCase() || "";
    }

    if (sortDirection === "asc") {
      return valueA > valueB ? 1 : -1;
    } else {
      return valueA < valueB ? 1 : -1;
    }
  });

  // Get current users for pagination
  const currentUsers = users || [];
  const totalPages = pagination?.totalPages || 1;
  const totalUsers = pagination?.totalItems || 0;

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  const nextPage = () => {
    if (currentPage < pagination?.totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSearch = (e) => {
    // Only start searching after user types at least 2 characters
    const value = e.target.value;
    setSearchQuery(value);

    // Reset to page 1 when searching
    if (value) {
      setCurrentPage(1);
    }
  };

  const handleSendNotification = (toAll = false) => {
    if (toAll) {
      setSendingToAll(true);
    } else {
      setSendingToSelected(true);
    }

    // Create notification data based on backend expectations
    const notificationData = {
      subject: "New Notification",
      message: notificationText
    };

    // If sending to selected users, include userIds array
    if (!toAll && selectedUsers.length > 0) {
      notificationData.userIds = selectedUsers;
    }
    // If sending to all users of a specific type
    else if (toAll) {
      // Fix: Change "type" to match what backend expects - it should be "type", not "userType"
      notificationData.type = userType || "BOTH";
    }

    // console.log("Sending notification data:", notificationData);

    dispatch(sendNotification(notificationData))
      .then((response) => {
        // console.log("Notification sent successfully:", response);
        setNotificationText("");
        setShowToast(true);

        setSendingToSelected(false);
        setSendingToAll(false);

        // Make sure to clear the toast after 3 seconds
        setTimeout(() => {
          setShowToast(false);
        }, 3000);

        // No need for the extra setTimeout here
      })
      .catch((error) => {
        console.error("Error sending notification:", error);
        setSendingToSelected(false);
        setSendingToAll(false);

        // No need for the extra setTimeout here
      });
  }

  // const handleSendNotificationToAll = () => {
  //   setSendingToAll(true);

  //   // Create notification data based on backend expectations
  //   const notificationData = {
  //     subject: "New Notification", 
  //     message: notificationText || "Default notification message" // Provide default message if empty
  //   };

  //   console.log("Sending notification to all users:", notificationData);

  //   dispatch(sendNotificationToAll(notificationData))
  //     .then((response) => {
  //       console.log("Notification sent successfully to all users:", response);
  //       setNotificationText("");
  //       setShowToast(true);

  //       setSendingToAll(false);

  //       setTimeout(() => {
  //         setShowToast(false);
  //       }, 3000);

  //       setTimeout(() => {
  //         dispatch(clearMessages());
  //         dispatch(clearErrors());
  //       }, 100);
  //     })
  //     .catch((error) => {
  //       console.error("Error sending notification to all users:", error);
  //       setSendingToAll(false);

  //       setTimeout(() => {
  //         dispatch(clearErrors());
  //       }, 100);
  //     });
  // }


  // Simplified handleSendNotificationToAll function
  const handleSendToAllUsers = () => {
    setSendingToAll(true);

    const notificationData = {
      subject: "New Notification",
      message: notificationText || "Default notification message for all users" // Use input text if available
    };

    dispatch(sendNotificationToAll(notificationData))
      .then(() => {
        // console.log("Notification sent to ALL users successfully");
        setNotificationText("");
        setSendingToAll(false);

        // Don't rely on the API message alone, also clear after 3 seconds
        setTimeout(() => {
          dispatch(clearMessages());
          dispatch(clearErrors());
        }, 3000);
      })
      .catch((error) => {
        console.error("Error sending notification to ALL users:", error);
        setSendingToAll(false);

        setTimeout(() => {
          dispatch(clearErrors());
        }, 3000);
      });
  };

  // Updated handleSendToOwners function
  const handleSendToOwners = () => {
    setSendingToAll(true);

    const notificationData = {
      subject: "New Notification",
      message: notificationText || "Default notification message for owners" // Use input text if available
    };

    dispatch(sendNotificationToOwners(notificationData))
      .then(() => {
        // console.log("Notification sent to OWNERS successfully");
        setNotificationText(""); // Clear the input after sending
        setSendingToAll(false);

        // Don't set separate toast, let the API success message show

        setTimeout(() => {
          dispatch(clearMessages());
          dispatch(clearErrors());
        }, 3000); // Clear messages after 3 seconds to match toast timing
      })
      .catch((error) => {
        console.error("Error sending notification to OWNERS:", error);
        setSendingToAll(false);

        setTimeout(() => {
          dispatch(clearErrors());
        }, 3000);
      });
  };

  // Updated handleSendToTenants function
  const handleSendToTenants = () => {
    setSendingToAll(true);

    const notificationData = {
      subject: "New Notification",
      message: notificationText || "Default notification message for tenants"
    };

    dispatch(sendNotificationToTenants(notificationData))
      .then(() => {
        // console.log("Notification sent to TENANTS successfully");
        setNotificationText(""); // Clear the input after sending
        setSendingToAll(false);

        // Don't set separate toast, let the API success message show

        setTimeout(() => {
          dispatch(clearMessages());
          dispatch(clearErrors());
        }, 3000); // Clear messages after 3 seconds to match toast timing
      })
      .catch((error) => {
        console.error("Error sending notification to TENANTS:", error);
        setSendingToAll(false);

        setTimeout(() => {
          dispatch(clearErrors());
        }, 3000);
      });
  };
  const handleUserTypeChange = (type) => {
    setUserType(type);
    setSelectedUsers([]);
    setCurrentPage(1); // Reset to first page when filter changes
  };


  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    setCurrentPage(1); // Reset to first page when sorting changes
  };

  const handleSelectUser = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === currentUsers.length) {
      // Deselect only users on current page
      const currentUserIds = currentUsers.map(user => user._id);
      setSelectedUsers(selectedUsers.filter(id => !currentUserIds.includes(id)));
    } else {
      // Select all users on current page
      const currentUserIds = currentUsers.map(user => user._id);
      const newSelectedUsers = [...selectedUsers];

      currentUserIds.forEach(id => {
        if (!newSelectedUsers.includes(id)) {
          newSelectedUsers.push(id);
        }
      });

      setSelectedUsers(newSelectedUsers);
    }
  };


  const sidebarWidth = "240px";

  return (
    <div className="flex">
      <Sidebar />

      <div
        className="flex-1 bg-gray-50 px-8 py-6 min-h-screen overflow-y-auto"
        style={{ marginLeft: sidebarWidth }}
      >
        <h1 className="text-2xl text-gray-700 font-semibold mb-6">Notification</h1>

        <div className="flex items-center justify-between mb-6 bg-white rounded-lg px-4 py-3 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-indigo-500" />
              <span className="text-gray-600 text-sm">Filter By</span>
            </div>
            <select
              className="border border-gray-200 rounded px-2 py-1 text-sm text-gray-700"
              value={userType}
              onChange={(e) => handleUserTypeChange(e.target.value)}
            >
              <option value="">All Users</option>
              <option value="TANANT">Tenant</option>
              <option value="OWNER">Owner</option>
            </select>
          </div>
          <div className="relative bg-gray-50 rounded-xl w-80">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by username or email"
              className="w-full pl-10 text-gray-700 pr-4 py-2 text-sm bg-transparent focus:outline-none"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-6">Notification</h2>

          <div className="space-y-4">
            <div>
              {/* <label className="block text-sm text-indigo-500 mb-2">Select users</label> */}
              {/* <select
                className="w-48 px-4 py-2 border text-gray-700 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              >
                <option>Name of user</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
                <option>Mike Johnson</option>
              </select> */}
            </div>

            <div>
              <textarea
                className="w-full p-4 border border-gray-200 rounded-lg bg-indigo-50 text-indigo-500 text-sm resize-none min-h-32"
                value={notificationText}
                onChange={(e) => setNotificationText(e.target.value)}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
                onClick={() => handleSendNotification(false)}
                disabled={selectedUsers.length === 0 || !notificationText || sendingToSelected || sendingToAll || notificationLoading}
              >
                Send notification
              </button>
              {/* <button 
  className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors "
  onClick={() => handleSendNotificationToall(false)}
  disabled={!notificationText || sendingToSelected}
>
  {sendingToAll ? "Sending..." : "Send notification all"}
</button> */}
              <button
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
                onClick={
                  userType === "OWNER"
                    ? handleSendToOwners
                    : userType === "TANANT"
                      ? handleSendToTenants
                      : handleSendToAllUsers
                }
                disabled={!notificationText || sendingToAll || notificationLoading}
              >
                {sendingToAll ? "Sending..." : userType === "OWNER"
                  ? "Send to all owners"
                  : userType === "TANANT"
                    ? "Send to all tenants"
                    : "Send notification to all"}
              </button>
            </div>
          </div>
        </div>

        {notificationSuccess && (
          <div className="fixed top-4 right-4 p-4 bg-green-100 text-green-700 rounded-md shadow-md z-50 animate-fade-in-out">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {notificationSuccess}
            </div>
          </div>
        )}
        {notificationError && (
          <div className="fixed top-4 right-4 p-4 bg-red-100 text-red-700 rounded-md shadow-md z-50 animate-fade-in-out">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {notificationError}
            </div>
          </div>
        )}


        {showToast && (
          <div className="fixed top-4 right-4 p-4 bg-green-100 text-green-700 rounded-md shadow-md z-50">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Notification sent successfully!
            </div>
          </div>
        )}

        {notificationError && (
          <div className="mt-2 p-2 bg-red-100 text-red-700 rounded-md">
            {notificationError}
          </div>
        )}

        {/* User Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Users</h2>
            <p className="text-sm text-gray-500 mt-1">Select users to send notifications</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="pl-6 py-3 text-left">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                        checked={currentUsers.length > 0 && selectedUsers.length >= currentUsers.length &&
                          currentUsers.every(user => selectedUsers.includes(user._id))}
                        onChange={handleSelectAll}
                      />
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("type")}
                  >
                    <div className="flex items-center gap-1">
                      User Type
                      {sortColumn === "type" && (
                        sortDirection === "asc" ?
                          <ChevronUp className="h-4 w-4 text-indigo-500" /> :
                          <ChevronDown className="h-4 w-4 text-indigo-500" />
                      )}
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("username")}
                  >
                    <div className="flex items-center gap-1">
                      Username



                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort("email")}
                  >
                    <div className="flex items-center gap-1">
                      Email
                      {sortColumn === "email" && (
                        sortDirection === "asc" ?
                          <ChevronUp className="h-4 w-4 text-indigo-500" /> :
                          <ChevronDown className="h-4 w-4 text-indigo-500" />
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                      Loading users...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-red-500">
                      {error}
                    </td>
                  </tr>
                ) : currentUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                      No users found
                    </td>
                  </tr>
                ) : (
                  currentUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="pl-6 py-4">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                            checked={selectedUsers.includes(user._id)}
                            onChange={() => handleSelectUser(user._id)}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.type === "OWNER" ? "bg-purple-100 text-purple-800" :
                          "bg-green-100 text-green-800"
                          }`}>
                          {user.type === "TANANT" ? "TENANT" : user.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {user.username}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.email}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className={`px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between ${searchQuery ? 'hidden' : ''}`}>
            {/* Existing pagination code */}

            <div className="text-sm text-gray-500">
              Showing {currentUsers.length > 0 ? ((currentPage - 1) * usersPerPage) + 1 : 0}-{((currentPage - 1) * usersPerPage) + currentUsers.length} of {totalUsers} users
            </div>


            {/* Pagination Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className={`p-1 rounded-md ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-indigo-500 hover:bg-indigo-50'}`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-1">
                {/* Show first page */}
                {currentPage > 3 && (
                  <button
                    onClick={() => paginate(1)}
                    className="px-3 py-1 rounded-md text-sm text-gray-600 hover:bg-indigo-50"
                  >
                    1
                  </button>
                )}

                {/* Show ellipsis if needed */}
                {currentPage > 4 && (
                  <span className="text-gray-500">...</span>
                )}

                {/* Show previous page if not on first page */}
                {currentPage > 1 && (
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    className="px-3 py-1 rounded-md text-sm text-gray-600 hover:bg-indigo-50"
                  >
                    {currentPage - 1}
                  </button>
                )}

                {/* Current page */}
                <button
                  className="px-3 py-1 rounded-md text-sm bg-indigo-500 text-white"
                >
                  {currentPage}
                </button>

                {/* Show next page if not on last page */}
                {currentPage < totalPages && (
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    className="px-3 py-1 rounded-md text-sm text-gray-600 hover:bg-indigo-50"
                  >
                    {currentPage + 1}
                  </button>
                )}

                {/* Show ellipsis if needed */}
                {currentPage < totalPages - 3 && (
                  <span className="text-gray-500">...</span>
                )}

                {/* Show last page */}
                {currentPage < totalPages - 2 && (
                  <button
                    onClick={() => paginate(totalPages)}
                    className="px-3 py-1 rounded-md text-sm text-gray-600 hover:bg-indigo-50"
                  >
                    {totalPages}
                  </button>
                )}
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage >= totalPages}
                className={`p-1 rounded-md ${currentPage >= totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-indigo-500 hover:bg-indigo-50'}`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

          </div>
        </div>
      </div>
      {(sendingToSelected || sendingToAll || notificationLoading) && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-5 rounded-lg shadow-lg flex flex-col items-center">
            <svg className="animate-spin h-10 w-10 text-indigo-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-700">Sending notification...</p>
          </div>
        </div>
      )}
    </div>
  );
}