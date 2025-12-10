import React, { useEffect, useState } from 'react'
import Sidebar from '@/components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { getOwners } from '@/redux/actions/ownerAction';

function Owner() {
    const dispatch = useDispatch();
    const { loading, users, pagination, error } = useSelector((state) => state.owners);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    // console.log(users);

    useEffect(() => {
        if (searchTerm) {
            dispatch(getOwners(1, 100, searchTerm));
        } else {
            dispatch(getOwners(currentPage, 10));
        }
    }, [dispatch, currentPage, searchTerm]);

    const paginate = (pageNumber) => {
        if (!searchTerm) {
            setCurrentPage(pageNumber);
            dispatch(getOwners(pageNumber, 10));
        }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
            dispatch(getOwners(currentPage - 1));
        }
    };

    const goToNextPage = () => {
        if (currentPage < pagination.totalPages) {
            setCurrentPage(currentPage + 1);
            dispatch(getOwners(currentPage + 1));
        }
    };

    const handleSearch = (searchQuery) => {
        setSearchTerm(searchQuery);
        if (searchQuery) {
            // Reset to page 1 when searching
            setCurrentPage(1);
            dispatch(getOwners(1, 100, searchQuery));
        } else {
            // When search is cleared, go back to paginated view
            dispatch(getOwners(1, 10));
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden ml-[240px]">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-xl font-semibold text-gray-800">Property Owner</h1>
                            {/* mb-4 */}

                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    placeholder="Search by name, email"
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
                                            {/* <th className="px-4 py-3 font-medium">ID</th> */}
                                            <th className="px-4 py-3 font-medium">NAME</th>
                                            <th className="px-4 py-3 font-medium">E-mail</th>
                                            <th className="px-4 py-3 font-medium">Address</th>
                                            <th className="px-4 py-3 font-medium">Phone</th>
                                            <th className="px-4 py-3 font-medium">Pincode</th>
                                            {/* <th className="px-4 py-3 font-medium">Status</th> */}
                                            <th className="px-4 py-3 font-medium">Document</th>
                                            {/* <th className="px-4 py-3 font-medium">DATE</th> */}
                                            {/* <th className="px-4 py-3 font-medium">Info</th> */}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((message) => (
                                            <tr key={message._id} className="border-b">
                                                {/* <td className="px-4 py-3 text-sm text-gray-700">{message._id.substring(message._id.length - 5)}</td> */}
                                                <td className="px-4 py-3 text-sm text-gray-700">{`${message.username}`}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{message.email}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{message.address}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{message.phone}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{message.pincode}</td>
                                                {/* <td className="px-4 py-3 text-sm text-gray-700">{message.status}</td> */}
                                                {message.ID_name && message?.ID_pdf && <td className='flex flex-col justify-center items-center'>
                                                    <p className="px-4 pt-3 text-sm text-gray-700">{message.ID_name}</p>
                                                    <button className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-md hover:bg-blue-200 transition-colors my-2" onClick={() => window.open(message?.ID_pdf, '_black')}>Open</button>
                                                </td>}
                                                {/* <td className="px-4 py-3 text-sm text-gray-700">{formatDate(message.createdAt)}</td> */}
                                                {/* <td className="px-4 py-3">
                                        <button
                                            onClick={() => handleInfoClick(message)}
                                            className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-md hover:bg-blue-200 transition-colors"
                                        >
                                            Info
                                        </button>
                                    </td> */}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>

                        {!searchTerm && pagination && (
                            <div className="flex items-center justify-between mt-6">
                                <div className="text-sm text-gray-500">
                                    Showing {users.length > 0 ? ((pagination.currentPage - 1) * pagination.itemsPerPage) + 1 : 0}-
                                    {((pagination.currentPage - 1) * pagination.itemsPerPage) + users.length} of {pagination.totalItems}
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
                                        className={`p-1 rounded-md border ${pagination.currentPage === pagination.totalPages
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
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Owner
