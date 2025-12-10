import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Head from 'next/head';
import Sidebar from '@/components/sidebar';
import { getMessages } from '@/redux/actions/messageAction';


export default function Message() {
  const dispatch = useDispatch();
  const { loading, messages, pagination, error } = useSelector((state) => state.messages);
  
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(2); // For February (1-indexed)
  const [selectedYear, setSelectedYear] = useState(2025);
  const [dateFilter, setDateFilter] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [messagesPerPage] = useState(5); // Adjust this value as needed
  const [filteredMessages, setFilteredMessages] = useState([]);

  // Calendar data
  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  useEffect(() => {
    if (dateFilter) {
      // If date filter is active, use large limit to disable pagination effectively
      dispatch(getMessages(1, 1000, searchTerm, dateFilter));
    } else if (searchTerm) {
      // If search is active
      dispatch(getMessages(1, 100, searchTerm));
    } else {
      // Normal pagination
      dispatch(getMessages(currentPage, 10));
    }
  }, [dispatch, currentPage, searchTerm, dateFilter]);

  // Helper functions for the calendar
  const getDaysInMonth = (year, month) => {
    return new Date(year, month, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month - 1, 1).getDay();
  };

  // Get days for the previous month to fill in the calendar
  const getPreviousMonthDays = () => {
    const firstDayOfMonth = getFirstDayOfMonth(selectedYear, selectedMonth);
    if (firstDayOfMonth === 0) return []; // Sunday, no need for previous month days
    
    const prevMonth = selectedMonth === 1 ? 12 : selectedMonth - 1;
    const prevYear = selectedMonth === 1 ? selectedYear - 1 : selectedYear;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);
    
    return Array.from({ length: firstDayOfMonth }, (_, i) => {
      return daysInPrevMonth - firstDayOfMonth + i + 1;
    });
  };

  const toggleDatePicker = () => {
    setShowDatePicker(!showDatePicker);
  };

  const handleInfoClick = (message) => {
    setSelectedMessage(message);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedMessage(null);
  };

  // Month navigation
  const goToPreviousMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  // Date filter apply function
  const applyDateFilter = () => {
    if (selectedDate) {
      const formattedDate = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
      setDateFilter(formattedDate);
      dispatch(getMessages(1, 1000, searchTerm, formattedDate));
      setCurrentPage(1);
    }
    setShowDatePicker(false);
  };

  // Clear date filter
  const clearDateFilter = () => {
    setSelectedDate(null);
    setDateFilter(null);
    dispatch(getMessages(1, 10, searchTerm));
  };

  // Get current messages for pagination
  const indexOfLastMessage = currentPage * messagesPerPage;
  const indexOfFirstMessage = indexOfLastMessage - messagesPerPage;
  const currentMessages = filteredMessages.slice(indexOfFirstMessage, indexOfLastMessage);

  // Change page
  const paginate = (pageNumber) => {
    if (!searchTerm && !dateFilter) { 
      setCurrentPage(pageNumber);
      dispatch(getMessages(pageNumber, 10));
    }
  };

  // Go to previous page
  const goToPreviousPage = () => {
    if (currentPage > 1 && !dateFilter) {
      setCurrentPage(currentPage - 1);
      dispatch(getMessages(currentPage - 1));
    }
  };

  // Go to next page
  const goToNextPage = () => {
    if (currentPage < pagination.totalPages && !dateFilter) {
      setCurrentPage(currentPage + 1);
      dispatch(getMessages(currentPage + 1));
    }
  };

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const handleSearch = (searchQuery) => {
    setSearchTerm(searchQuery);
    if (searchQuery) {
      // Reset to page 1 when searching
      setCurrentPage(1);
      dispatch(getMessages(1, 100, searchQuery));
    } else {
      // When search is cleared, go back to paginated view
      dispatch(getMessages(1, 10));
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden ml-[240px]">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="text-xl font-semibold text-gray-800 mb-4">Message Manager</h1>
            
            {/* Filters and Search */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-md px-3 py-1.5 bg-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  <span className="text-sm text-gray-600">Filter By</span>
                </div>
                
                <div className="relative">
                  <div className="flex items-center">
                    <button 
                      onClick={toggleDatePicker}
                      className="flex items-center border rounded-md px-3 py-1.5 bg-white"
                    >
                      <span className="text-sm text-gray-600 mr-2">Date</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {selectedDate && (
                      <div className="ml-2 flex items-center bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
                        <span className="text-xs">
                          {`${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
                        </span>
                        <button 
                          onClick={clearDateFilter}
                          className="ml-1 text-indigo-400 hover:text-indigo-600"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {showDatePicker && (
                    <div className="absolute top-10 left-0 bg-white rounded-lg shadow-lg w-64 z-50">
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-sm text-gray-600 font-medium">
                            {new Date(selectedYear, selectedMonth - 1).toLocaleString('default', { month: 'long' })} {selectedYear}
                          </h3>
                          <div className="flex items-center">
                            <button 
                              className="p-1 rounded-full hover:bg-gray-100"
                              onClick={goToPreviousMonth}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>
                            <button 
                              className="p-1 rounded-full hover:bg-gray-100"
                              onClick={goToNextMonth}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-7 gap-1 mb-2">
                          {daysOfWeek.map((day, i) => (
                            <div key={i} className="h-8 flex items-center justify-center">
                              <span className="text-xs text-gray-700">{day}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-7 gap-1">
                          {getPreviousMonthDays().map(day => (
                            <div key={`prev-${day}`} className="h-8 flex items-center justify-center">
                              <span className="text-xs text-gray-400">{day}</span>
                            </div>
                          ))}
                          
                          {Array.from({ length: getDaysInMonth(selectedYear, selectedMonth) }, (_, i) => i + 1).map(day => (
                            <div 
                              key={day}
                              onClick={() => setSelectedDate(day)}
                              className={`h-8 flex items-center justify-center rounded-full cursor-pointer
                                ${selectedDate === day ? 'bg-indigo-500 text-white' : 'hover:bg-gray-100 text-gray-700'}`}
                            >
                              <span className="text-xs">{day}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-4 text-xs text-gray-500 text-center">
                          *Select a date to filter messages
                        </div>
                        
                        <div className="mt-4 flex justify-center">
                          <button 
                            className="bg-indigo-500 text-white text-sm py-2 px-4 rounded"
                            onClick={applyDateFilter}
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search by name, email or message..."
                  className="pl-10 pr-4 py-2 border text-gray-500 rounded-md w-64 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <div className="absolute left-3 top-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                {searchTerm && (
                  <button 
                    onClick={() => handleSearch("")}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            
            {/* Message Table */}
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex justify-center items-center py-10">
                  <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
                </div>
              ) : error ? (
                <div className="text-center py-10 text-red-500">
                  {error}
                </div>
              ) : (
                <table className="min-w-full">
                  <thead>
                    <tr className="text-left text-xs text-gray-500 border-b">
                      <th className="px-4 py-3 font-medium">ID</th>
                      <th className="px-4 py-3 font-medium">NAME</th>
                      <th className="px-4 py-3 font-medium">E-mail</th>
                      <th className="px-4 py-3 font-medium">DATE</th>
                      <th className="px-4 py-3 font-medium">Info</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((message) => (
                      <tr key={message._id} className="border-b">
                        <td className="px-4 py-3 text-sm text-gray-700">{message._id.substring(message._id.length - 5)}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{`${message.firstName} ${message.lastName}`}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{message.email}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{formatDate(message.createdAt)}</td>
                        <td className="px-4 py-3">
                          <button 
                            onClick={() => handleInfoClick(message)}
                            className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-md hover:bg-blue-200 transition-colors"
                          >
                            Info
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            
            {/* Pagination - Only show when no date filter is active */}
            {!searchTerm && !dateFilter && pagination && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-500">
                  Showing {messages.length > 0 ? ((pagination.currentPage - 1) * pagination.itemsPerPage) + 1 : 0}-
                  {((pagination.currentPage - 1) * pagination.itemsPerPage) + messages.length} of {pagination.totalItems}
                </div>
                <div className="flex items-center space-x-1">
                  <button 
                    onClick={goToPreviousPage} 
                    disabled={pagination.currentPage === 1}
                    className={`p-1 rounded-md border ${pagination.currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  {/* Page Numbers */}
                  {Array.from({ length: Math.min(5, pagination.totalPages) }).map((_, i) => {
                    // Determine which page numbers to show
                    let pageNum;
                    const totalPages = pagination.totalPages;
                    
                    if (totalPages <= 5) {
                      // If we have 5 or fewer pages, show all pages
                      pageNum = i + 1;
                    } else {
                      // For more than 5 pages, create a window around current page
                      if (pagination.currentPage <= 3) {
                        // Near the start
                        pageNum = i + 1;
                        if (i === 4) pageNum = totalPages;
                      } else if (pagination.currentPage >= totalPages - 2) {
                        // Near the end
                        pageNum = totalPages - 4 + i;
                      } else {
                        // Somewhere in the middle
                        pageNum = pagination.currentPage - 2 + i;
                      }
                    }
                    
                    // Add ellipsis for page number gaps
                    if ((totalPages > 5 && i === 3 && pagination.currentPage < totalPages - 2) || 
                        (totalPages > 5 && i === 1 && pagination.currentPage > 3)) {
                      return (
                        <span key={`ellipsis-${i}`} className="px-3 py-1 text-gray-500">...</span>
                      );
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => paginate(pageNum)}
                        className={`w-8 h-8 rounded-md border flex items-center justify-center text-sm
                          ${pagination.currentPage === pageNum 
                            ? 'bg-indigo-600 text-white border-indigo-600' 
                            : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  <button 
                    onClick={goToNextPage} 
                    disabled={pagination.currentPage === pagination.totalPages}
                    className={`p-1 rounded-md border ${
                      pagination.currentPage === pagination.totalPages 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Search results count */}
            {searchTerm && messages.length > 0 && (
              <div className="mt-6 text-sm text-gray-500">
                Found {messages.length} {messages.length === 1 ? 'result' : 'results'} for "{searchTerm}"
              </div>
            )}

            {/* Date filter results count */}
            {dateFilter && messages.length > 0 && (
              <div className="mt-6 text-sm text-gray-500">
                Showing all {messages.length} messages from {`${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
              </div>
            )}

            {/* No results message */}
            {((searchTerm && messages.length === 0) || (dateFilter && messages.length === 0)) && !loading && (
              <div className="mt-6 text-center py-10 text-gray-500">
                {searchTerm ? `No results found for "${searchTerm}"` : `No messages found for ${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Info Popup */}
      {showPopup && selectedMessage && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 overflow-hidden">
            {/* Popup Header */}
            <div className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
              <h3 className="text-lg font-medium">User Details</h3>
              <button 
                onClick={closePopup}
                className="text-white hover:text-gray-200 focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Popup Content */}
            <div className="p-6">
              <div className="mb-6">
                <div className="h-20 w-20 rounded-full bg-indigo-100 mx-auto flex items-center justify-center mb-4">
                  <span className="text-2xl font-semibold text-indigo-600">
                    {selectedMessage.firstName.charAt(0)}{selectedMessage.lastName.charAt(0)}
                  </span>
                </div>
                <h4 className="text-xl font-medium text-center text-gray-800">
                  {selectedMessage.firstName} {selectedMessage.lastName}
                </h4>
                <p className="text-gray-500 text-center">{selectedMessage.email}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Message:</h5>
                <p className="text-gray-600">{selectedMessage.message}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Created At</p>
                  <p className="text-sm text-gray-600 font-medium">{formatDate(selectedMessage.createdAt)}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Updated At</p>
                  <p className="text-sm text-gray-600 font-medium">{formatDate(selectedMessage.updatedAt)}</p>
                </div>
              </div>
            </div>
            
            {/* Popup Footer */}
            <div className="bg-gray-50 px-6 py-3 flex justify-end">
              <button 
                onClick={closePopup}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}