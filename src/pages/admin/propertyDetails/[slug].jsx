import React, { useEffect } from 'react'
import Sidebar from '@/components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { getSinglePropertyByAdmin } from '@/redux/actions/propertyManagementAction';
import { useRouter } from 'next/router';
import Image from "next/image";
import moment from 'moment';

function PropertyDetails() {
    const dispatch = useDispatch();
    const { loading, pagination, error, single_property } = useSelector((state) => state.propertyManagements);
    const router = useRouter();
    const slug = router.query.slug
    // console.log(single_property);

    useEffect(() => {
        dispatch(getSinglePropertyByAdmin(slug));
    }, [dispatch, slug]);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden ml-[240px]">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h1 className="text-xl font-semibold text-gray-800 mb-6">Property Details</h1>


                        <div className="2xl:container 2xl:mx-auto">
                            <div className="relative">
                                <div
                                    className={` ${single_property?.image?.length === 1
                                        ? "md:grid-cols-1 grid-cols-1 mx-1"
                                        : single_property?.image?.length === 2
                                            ? "md:grid-cols-2 grid-cols-1"
                                            : "md:grid-cols-2 grid-cols-1"
                                        } grid mt-2 md:mt-0 gap-4 px-2 lg:px-0`}
                                >
                                    {single_property?.image?.length === 1 ? (
                                        <div className="col-span-1 w-full">
                                            <Image
                                                width={1500}
                                                height={400}
                                                src={single_property.image[0]}
                                                alt="Room image"
                                                className="w-full md:h-[750px] object-cover rounded-2xl"
                                            />
                                        </div>
                                    ) : single_property?.image?.length === 2 ? (
                                        <>
                                            {single_property.image.map((img, index) => (
                                                <div className="col-span-1" key={index}>
                                                    <Image
                                                        width={1500}
                                                        height={600}
                                                        src={img}
                                                        alt={`Room image ${index + 1}`}
                                                        className="w-full h-full object-cover rounded-2xl"
                                                    />
                                                </div>
                                            ))}
                                        </>
                                    ) : (
                                        <>
                                            {single_property?.image?.slice(0, 1)?.map((img) => (
                                                <div className="col-span-1" key={img}>
                                                    <Image
                                                        width={1500}
                                                        height={600}
                                                        src={img}
                                                        alt="Room image"
                                                        className="w-full md:h-full h-80 object-cover rounded-2xl"
                                                    />
                                                </div>
                                            ))}

                                            <div className="col-span-1 grid grid-cols-1 gap-4 md:grid-cols-2">
                                                {single_property?.image?.slice(1, 5)?.map((img, i) => (
                                                    <div key={i} className="flex justify-center">
                                                        <Image
                                                            width={1200}
                                                            height={600}
                                                            src={img}
                                                            alt={`Room ${i + 1}`}
                                                            className="w-full h-80 rounded-2xl object-cover"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="mx-5 lg:mx-20 flex flex-col lg:flex-row justify-between  lg:justify-between my-10 gap-10">
                                <div>
                                    <p className="text-black font-semibold text-3xl">
                                        {single_property?.ownername}
                                    </p>
                                    <span className="text-black text-sm mt-10">
                                        {single_property?.propertytype}
                                    </span>

                                    <div className="max-w-2xl">
                                        <p className="text-black mt-5 mb-2 text-xl font-semibold">
                                            Description
                                        </p>
                                        <p className="text-black text-base leading-7 max-w-2xl">
                                            {single_property?.description}
                                        </p>
                                        <p className="text-black mt-5 mb-2 text-xl font-semibold">
                                            Date
                                        </p>
                                        <p className="text-black text-base leading-7 max-w-2xl">
                                            {moment(single_property?.createdAt).format("DD-MM-YYYY")}
                                        </p>
                                        <p className="text-black mt-5 mb-2 text-xl font-semibold">
                                            Rent due date
                                        </p>
                                        <p className="text-black text-base leading-7 max-w-2xl">
                                            {single_property?.rentduedate} Every Month
                                        </p>

                                        <p className="text-black mt-5 mb-2 text-xl font-semibold">
                                            Price
                                        </p>
                                        <p className="text-black text-base leading-7 max-w-2xl">
                                            {single_property?.price}
                                        </p>
                                        <p className="text-black mt-5 mb-2 text-xl font-semibold">
                                            Neighbourhood
                                        </p>
                                        <p className="text-black text-base ">
                                            {single_property?.neighbourdescription}
                                        </p>

                                        <p className="text-black mt-5 text-xl font-semibold">Utilities</p>

                                        <div className="text-black ">
                                            <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-2 md:gap-10 lg:gap-12">
                                                {single_property?.utilities?.map((amenity, i) => (<div key={i} className="text-black flex flex-col items-center">
                                                    <p className="text-center tracking-tight">{i + 1}. {amenity?.name && amenity?.name.toLowerCase()}</p>
                                                </div>))}
                                            </div>
                                        </div>

                                        <p className="text-black mt-5 text-xl font-semibold">
                                            Amenities
                                        </p>

                                        <div className="text-black ">
                                            <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-2 md:gap-10 lg:gap-12">
                                                {single_property?.amenities?.map((amenity, i) => (
                                                    <div
                                                        key={i}
                                                        className="text-black flex flex-col items-center gap-2"
                                                    >
                                                        <img
                                                            src={`/icon${amenity?.icon}`}
                                                            alt={amenity.name}
                                                            className="w-8 h-8"
                                                        />
                                                        <p className="text-center tracking-tight">{amenity?.name && amenity?.name.toLowerCase()}</p>
                                                    </div>
                                                ))}
                                            </div>




                                        </div>


                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default PropertyDetails
