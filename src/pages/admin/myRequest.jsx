import React, { useEffect } from 'react'
import Sidebar from '@/components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { getWalletRequest, UpdateWalletStatus, deleteWalletRequest } from '@/redux/actions/myRequestAction';
import moment from 'moment';
import { RiDeleteBinLine } from "react-icons/ri";
import Swal from "sweetalert2";

function MyRequest() {
    const dispatch = useDispatch();
    const { loading, data, error } = useSelector((state) => state.myRequests);

    // console.log(data)

    useEffect(() => {
        dispatch(getWalletRequest());
    }, []);

    const UpdateWallet = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to proceed with the completion? change this to You want to proceed with the complete?",
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            cancelButtonText: 'No',
            confirmButtonText: "Yes",
            confirmButtonColor: "#4355e7"
        })
            .then(function (result) {
                if (result.isConfirmed) {
                    dispatch(UpdateWalletStatus(id));
                } else if (result.isDenied) {
                    // setFullUserDetail({})
                }
            });
    };

    const deleteWallet = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to proceed with the deletion? change this to You want to proceed with the delete?",
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            cancelButtonText: 'No',
            confirmButtonText: "Yes",
            confirmButtonColor: "#4355e7"
        })
            .then(function (result) {
                if (result.isConfirmed) {
                    dispatch(deleteWalletRequest(id));
                } else if (result.isDenied) {
                    // setFullUserDetail({})
                }
            });
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden ml-[240px]">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-xl font-semibold text-gray-800">My Request</h1>
                        </div>

                        {data?.map((item, i) => (<div key={i} className="mb-3">
                            <div className="border-[2px]  border-black">

                                <div className="bg-white w-full flex justify-between items-center  md:px-5 md:p-3 p-1 md:gap-5 gap-3">
                                    <div>
                                        <p className="text-black text-semibold md:text-base text-xs">{moment(item?.createdAt).format("DD-MM-YYYY, HH:mm:ss")}</p>
                                        <p className="text-black font-semibold md:text-base text-xs mt-3">{item?.note}</p>
                                    </div>

                                    <div className="flex justify-center items-center md:gap-5 gap-3">
                                        <div className="flex flex-col justify-center items-start">
                                            <p className="text-black font-semibold md:text-base text-xs"> XOF {item?.amount}</p>
                                            <div className='flex justify-center items-center gap-5 mt-3'>
                                                {item?.status === 'Completed' && <p className="text-green-800 font-semibold md:text-base text-xs">{item?.status}</p>}
                                                {item?.status === 'Pending' && <button className="h-[38px] md:w-[110px] w-[90px] bg-[#4355e7] text-white md:text-base text-sm font-normal rounded-[8px]" onClick={() => UpdateWallet(item?._id)}>Complete</button>}
                                                <div className="md:h-10 h-8 md:w-10 w-8 bg-[#4355e7] rounded items-center flex justify-center cursor-pointer" onClick={() => deleteWallet(item?._id)}>
                                                    <RiDeleteBinLine className="text-white md:text-[24px] text-xl" />
                                                </div>
                                            </div>
                                        </div>
                                        {/* <div className="md:h-10 h-8 md:w-10 w-8 bg-[#4355e7] rounded items-center flex justify-center cursor-pointer" onClick={() => deleteProduct(props?.data?._id)}>
                                            <RiDeleteBinLine className="text-white md:text-[24px] text-xl" />
                                        </div> */}
                                    </div>

                                </div>
                            </div>
                        </div>))}

                        {data?.length === 0 && <div className='w-full md:h-[500px] h-[200px] flex justify-center items-center'>
                            <p className="text-2xl text-black font-normal text-center">No Request</p>
                        </div>}
                    </div>
                </main>
            </div>

        </div>
    )
}

export default MyRequest
