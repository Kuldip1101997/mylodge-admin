"use client";

import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import Sidebar from '@/components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviews } from '@/redux/actions/reviewsAction';

const Reviews = () => {
    const dispatch = useDispatch();
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    
    // Date filter state
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1); // Current month (1-indexed)
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [dateFilter, setDateFilter] = useState(null);
    
    // Calendar helpers
    const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];
    
    // Get reviews data from Redux store
    const { reviews = [], pagination = { total: 0, page: 1, pages: 0 }, loading, error } = useSelector((state) => state.review || {});
    
    const totalPages = pagination.pages;
    
    useEffect(() => {
        if (dateFilter) {
            // If date filter is active, fetch with the date filter
            dispatch(fetchReviews(1, 999, searchQuery, dateFilter));
        } else if (searchQuery) {
            // If search is active
            dispatch(fetchReviews(1, 999, searchQuery));
        } else {
            // Normal pagination
            dispatch(fetchReviews(currentPage));
        }
    }, [dispatch, currentPage, searchQuery, dateFilter]);

    const handleSearch = (value) => {
        setSearchQuery(value);
    };
    
    // Date picker toggle
    const toggleDatePicker = () => {
        setShowDatePicker(!showDatePicker);
    };
    
    // Calendar helper functions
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

    // Apply date filter
 const applyDateFilter = () => {
    if (selectedDate) {
        const formattedDate = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
        setDateFilter(formattedDate);
        setShowDatePicker(false);
        
        // Reset to first page when applying filter
        setCurrentPage(1);
        
        // Fetch with date filter
        dispatch(fetchReviews(1, 999, searchQuery, formattedDate));
    } else {
        setShowDatePicker(false);
    }
};


  const clearDateFilter = () => {
    setSelectedDate(null);
    setDateFilter(null);
    
    // Reset to first page when clearing filter
    setCurrentPage(1);
    
    // Fetch without date filter
    dispatch(fetchReviews(currentPage, 5, searchQuery));
};

    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    // Helper function to generate page numbers array for pagination
    const getPageNumbers = () => {
        const pageNumbers = [];
        
        // Display max 5 page numbers
        if (totalPages <= 5) {
            // If 5 or fewer pages, show all
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            // Always include first page
            pageNumbers.push(1);
            
            // Add ellipsis for skipped pages at beginning if needed
            if (currentPage > 3) {
                pageNumbers.push('...');
            }
            
            // Add pages around current page
            const startPage = Math.max(2, currentPage - 1);
            const endPage = Math.min(totalPages - 1, currentPage + 1);
            
            for (let i = startPage; i <= endPage; i++) {
                if (i !== 1 && i !== totalPages) {
                    pageNumbers.push(i);
                }
            }
            
            // Add ellipsis for skipped pages at end if needed
            if (currentPage < totalPages - 2) {
                pageNumbers.push('...');
            }
            
            // Always include last page
            pageNumbers.push(totalPages);
        }
        
        return pageNumbers;
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Simply include your existing Sidebar component */}
            <Sidebar />
            
            {/* Main content area with dynamic margin based on Sidebar state */}
            <div className="flex-1 ml-[240px] transition-all duration-300">
                <div className="p-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <button onClick={toggleDatePicker} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50">
                                        <Filter className="w-4 h-4 text-gray-700" />
                                        <span className="text-sm text-gray-700">Filter By</span>
                                        <span className="text-sm text-gray-700">Date</span>
                                    </button>
                                    
                                    {/* Show active date filter tag */}
                                   {selectedDate && dateFilter && (
    <div className="absolute top-2 -right-26 bg-blue-50 text-blue-600 px-2 py-1 rounded-full text-xs flex items-center">
        <span>
            {`${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
        </span>
        <button 
            onClick={(e) => {
                e.stopPropagation();
                clearDateFilter();
            }}
            className="ml-1 text-blue-400 hover:text-blue-600"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
    </div>
)}
                                    
                                    {/* Date Picker */}
                                    {showDatePicker && (
                                        <div className="absolute top-12 left-0 bg-white rounded-lg shadow-lg w-64 z-50">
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
                                                                ${selectedDate === day ? 'bg-blue-500 text-white' : 'hover:bg-gray-100 text-gray-700'}`}
                                                        >
                                                            <span className="text-xs">{day}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                
                                                <div className="mt-4 text-xs text-gray-500 text-center">
                                                    *Select a date to filter reviews
                                                </div>
                                                
                                                <div className="mt-4 flex justify-center">
                                                    <button 
                                                        className="bg-blue-500 text-white text-sm py-2 px-4 rounded"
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
                                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchQuery}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    className="pl-10 pr-4 py-2 border border-gray-300 text-gray-600 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                {searchQuery && (
                                    <button 
                                        onClick={() => handleSearch("")}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Loading state */}
                        {loading && (
                            <div className="flex justify-center p-8">
                                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                            </div>
                        )}

                        {/* Error state */}
                        {error && (
                            <div className="bg-red-50 p-4 rounded-lg text-red-500 mb-4">
                                {error}
                            </div>
                        )}

                        {/* Reviews list */}
                        {!loading && !error && (
                            <div className="space-y-4">
                                {reviews && reviews.length > 0 ? (
                                    reviews.map((review) => (
                                        <div key={review._id} className="bg-white p-6 rounded-lg border border-gray-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-sm text-gray-500">
                                                    {formatDate(review.createdAt)}
                                                </span>
                                            </div>
                                           <div className="flex gap-1 mb-2">
    {Array.from({ length: 5 }).map((_, i) => {
        const rating = parseFloat(review.rating) || 5;
        const isHalfStar = rating - i > 0 && rating - i < 1;
        const isFullStar = rating - i >= 1;
        
        return (
            <span key={i}>
                {isFullStar && (
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                )}
                {isHalfStar && (
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <defs>
                            <linearGradient id={`half-star-gradient-${review._id}-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="50%" stopColor="currentColor" />
                                <stop offset="50%" stopColor="#D1D5DB" />
                            </linearGradient>
                        </defs>
                        <path 
                            fill={`url(#half-star-gradient-${review._id}-${i})`} 
                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" 
                        />
                    </svg>
                )}
                {!isFullStar && !isHalfStar && (
                    <svg className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                )}
            </span>
        );
    })}
</div>
                                            <div className="text-sm font-medium text-gray-700 mb-2">
                                                {review.user?.username || 'Anonymous'}
                                            </div>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {review.reviewMessage}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center p-8 text-gray-500">
                                        No reviews found
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Enhanced Pagination - Only show when no filters are active */}
                        {!loading && reviews && reviews.length > 0 && !searchQuery && !dateFilter && (
                            <div className="mt-6 flex items-center justify-between">
                                <span className="text-sm text-gray-500">
                                    Showing {reviews.length > 0 ? ((pagination.page - 1) * 5) + 1 : 0}-{Math.min(pagination.page * 5, pagination.total)} of {pagination.total} reviews
                                </span>
                                
                                <div className="flex items-center justify-center">
                                    {/* Previous page button */}
                                    <button 
                                        className="p-2 rounded-md border border-gray-200 hover:bg-gray-100 disabled:opacity-50 disabled:bg-gray-50 mr-2"
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    
                                    {/* Page numbers */}
                                    <div className="flex items-center">
                                        {getPageNumbers().map((page, index) => (
                                            <div key={index}>
                                                {page === '...' ? (
                                                    <span className="px-3 py-1 text-gray-500">...</span>
                                                ) : (
                                                    <button
                                                        className={`px-3 py-1 mx-1 rounded-md ${
                                                            currentPage === page
                                                                ? 'bg-blue-500 text-white'
                                                                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                                                        }`}
                                                        onClick={() => setCurrentPage(page)}
                                                    >
                                                        {page}
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {/* Next page button */}
                                    <button 
                                        className="p-2 rounded-md border border-gray-200 hover:bg-gray-100 disabled:opacity-50 disabled:bg-gray-50 ml-2"
                                        disabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Search results count */}
                        {searchQuery && reviews.length > 0 && (
                            <div className="mt-6 text-sm text-gray-500">
                                Found {reviews.length} {reviews.length === 1 ? 'result' : 'results'} for "{searchQuery}"
                            </div>
                        )}

                        {/* Date filter results count */}
                        {dateFilter && reviews.length > 0 && (
                            <div className="mt-6 text-sm text-gray-500">
                                Showing all {reviews.length} reviews from {`${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
                            </div>
                        )}

                        {/* No results message */}
                        {((searchQuery && reviews.length === 0) || (dateFilter && reviews.length === 0)) && !loading && (
                            <div className="mt-6 text-center py-10 text-gray-500">
                                {searchQuery ? `No results found for "${searchQuery}"` : `No reviews found for ${String(selectedDate).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reviews;