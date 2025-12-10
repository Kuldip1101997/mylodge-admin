import React, { useEffect, useState } from 'react'
import Sidebar from '@/components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { getTransaction } from '@/redux/actions/walletAction';
import moment from 'moment';
import { IoIosAdd } from "react-icons/io";
import { IoIosRemove } from "react-icons/io";
import { usePathname, useRouter } from "next/navigation";

function Wallet() {
    const dispatch = useDispatch();
    const { loading, data, pagination, error } = useSelector((state) => state.wallets);
    const [currentPage, setCurrentPage] = useState(1);
    const router = useRouter();

    // console.log(data);

    useEffect(() => {
        dispatch(getTransaction(currentPage, 10));
    }, [dispatch, currentPage]);

    const paginate = (pageNumber) => {
        // if (!searchTerm) {
        setCurrentPage(pageNumber);
        dispatch(getTransaction(pageNumber, 10));
        // }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
            dispatch(getTransaction(currentPage - 1));
        }
    };

    const goToNextPage = () => {
        if (currentPage < pagination.totalPages) {
            setCurrentPage(currentPage + 1);
            dispatch(getTransaction(currentPage + 1));
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden ml-[240px]">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-xl font-semibold text-gray-800">Wallet</h1>
                        </div>

                        <div className='flex justify-between items-center mb-5'>
                            <p className="font-bold md:text-lg text-sm text-black">Transanction History</p>
                            <button className="h-[38px] md:w-[180px] w-[90px] bg-[#4355e7] text-white md:text-base text-sm font-normal rounded-[8px]" onClick={() => { router.push(`/admin/myRequest`) }}>All Request</button>
                        </div>

                        {data?.map((item, i) => (<div key={i} className="mb-3">
                            <div className="border-[2px]  border-black">

                                <div className="bg-white w-full flex justify-between items-center  md:px-5 md:p-3 p-1">
                                    <div>
                                        <p className="text-black text-semibold md:text-base text-xs">{moment(item?.createdAt).format("DD-MM-YYYY, HH:mm:ss")}</p>
                                        <p className="text-black font-semibold md:text-base text-xs">{item?.notification}</p>
                                    </div>

                                    {item?.transactionType === 'CREDIT' && <div className="flex justify-center items-center">
                                        <IoIosAdd className={`w-6 h-6 text-green-800`} />
                                        <p className="text-green-800 font-semibold md:text-base text-xs"> XOF {item?.amount}</p>
                                    </div>}
                                    {item?.transactionType === 'DEBIT' && <div className="flex justify-center items-center">
                                        <IoIosRemove className={`w-6 h-6 text-red-600`} />
                                        <p className="text-red-600 font-semibold md:text-base text-xs"> XOF {item.amount}</p>
                                    </div>}
                                </div>
                            </div>
                        </div>))}

                        {pagination && (
                            <div className="flex items-center justify-between mt-6">
                                <div className="text-sm text-gray-500">
                                    Showing {data.length > 0 ? ((pagination.currentPage - 1) * pagination.itemsPerPage) + 1 : 0}-
                                    {((pagination.currentPage - 1) * pagination.itemsPerPage) + data.length} of {pagination.totalItems}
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

export default Wallet
