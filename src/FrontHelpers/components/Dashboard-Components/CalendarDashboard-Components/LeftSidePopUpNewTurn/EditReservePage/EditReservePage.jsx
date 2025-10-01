// components/EditServicePage.jsx

import { useRouter } from 'next/navigation'
import React from 'react'

const EditReservePage = () => {
    const router = useRouter()

    return (
        <div
            className="flex flex-col min-h-screen bg-gray-100 p-4 font-sans text-right"
            dir="rtl"
        >
            {/* Header */}
            <div className="flex items-center justify-between py-4">
                <button
                    onClick={() => router.back()}
                    className="text-2xl text-gray-600"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
                <h1 className="text-2xl font-bold">ویرایش خدمات</h1>
                <div className="w-6"></div> {/* Placeholder for alignment */}
            </div>

            {/* Service Card */}
            <div className="bg-blue-600 text-white rounded-xl shadow-lg p-4 my-4 flex items-center justify-between">
                <div className="flex items-center">
                    <div className="flex flex-col">
                        <h2 className="text-lg font-semibold">کوتاهی مو</h2>
                        <p className="text-sm">45 دقیقه</p>
                        <div className="flex items-center mt-2">
                            <span className="text-sm">سارا کاظمی</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 ml-2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                    />
                </svg>
            </div>

            {/* Form Sections */}
            <div className="space-y-4 my-4">
                {/* Price Section */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">قیمت</label>
                        <div className="flex mt-1">
                            <input
                                type="text"
                                placeholder="200"
                                className="w-full p-2 border border-gray-300 rounded-lg text-right"
                            />
                            <span className="px-3 py-2 bg-gray-200 text-gray-700 rounded-l-lg">
                                تومان
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">تخفیف</label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>تخفیف ندارد</option>
                        </select>
                    </div>
                </div>

                {/* Time and Start Time Section 1 */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">
                            زمان شروع
                        </label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>10:05</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">
                            مدت زمان
                        </label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>40 دقیقه</option>
                        </select>
                    </div>
                </div>

                {/* Time and Start Time Section 2 */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">
                            زمان شروع
                        </label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>10:05</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">
                            مدت زمان
                        </label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>40 دقیقه</option>
                        </select>
                    </div>
                </div>

                {/* Employees Section */}
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex flex-col">
                        <label className="text-gray-600 text-sm">
                            کارمندان
                        </label>
                        <select className="w-full p-2 border border-gray-300 rounded-lg mt-1 text-right">
                            <option>سارا کاظمی</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto flex justify-between items-center py-4">
                <button className="bg-red-500 text-white p-3 rounded-lg shadow-md">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
                <button className="bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md flex-grow ml-4">
                    ذخیره
                </button>
            </div>
        </div>
    )
}

export default EditReservePage
