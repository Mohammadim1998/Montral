import React, { useState } from 'react'
import PendingReservations from './PendingReservations'
import Comments from './Comments'
import News from './News'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG'
import StarSVG from '../../../../images/dashboardImages/StarSVG'
import MessageTextSVG from '../../../../images/dashboardImages/MessageTextSVG'
import ArrowDashRight from '../../../../images/dashboardImages/ArrowDashRight'

const PopupCommon = ({ handleOpenBell, isMobile }) => {
    const DataMenubar = [
        {
            title: 'رزروهای در انتظار تایید',
            component: <PendingReservations />,
            icon: (isSelected) => (
                <CalendarSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
        {
            title: 'نظرات ثبت شده',
            component: <Comments />,
            icon: (isSelected) => (
                <StarSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
        {
            title: 'اخبار بیتیفو',
            component: <News />,
            icon: (isSelected) => (
                <MessageTextSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
    ]

    const [selectedItem, setSelectedItem] = useState(DataMenubar[0])

    return (
        <div className="p-5">
            {/* Header Section */}
            <div
                className={`flex items-center justify-between ${isMobile ? '' : 'border-b-[2px] border-[#2E2B2B1A] h-12'} p-2 relative`}
            >
                {isMobile && (
                    <button
                        className="text-primary text-[14px]"
                        onClick={() => setSelectedItem(DataMenubar[0])} // Assuming "back" resets to the first item
                    >
                        <ArrowDashRight
                            width="24"
                            height="24"
                            stroke="#222E44"
                        />
                    </button>
                )}
                {!isMobile && (
                    <p className="text-center text-[16px] font-bold absolute left-1/2 transform -translate-x-1/2">
                        {selectedItem.title}
                    </p>
                )}
                <div
                    onClick={handleOpenBell}
                    className={`cursor-pointer ${!isMobile ? 'absolute left-4' : ''}`}
                >
                    <CloseCircle
                        width={isMobile ? '24' : '35'}
                        height={isMobile ? '24' : '35'}
                        stroke={isMobile ? '#222E44' : '#004096'}
                    />
                </div>
            </div>
            {isMobile && (
                <p className="text-[14px] font-semibold text-[#222E44] my-3">
                    اطلاع رسانی
                </p>
            )}

            {/* Content Layout */}
            {isMobile ? (
                // Mobile Layout
                <div className="pt-2">
                    <div className="flex justify-evenly overflow-x-auto gap-3 py-2">
                        {DataMenubar.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center cursor-pointer w-[80px]"
                                onClick={() => setSelectedItem(item)}
                            >
                                <div
                                    className={`w-[40px] h-[40px] md:w-[56px] md:h-[56px] flex items-center justify-center p-[8px] rounded-[10px] md:rounded-[15px] ${
                                        selectedItem.title === item.title
                                            ? 'bg-primary'
                                            : 'bg-blue-200'
                                    }`}
                                >
                                    {item.icon(
                                        selectedItem.title === item.title
                                    )}
                                </div>
                                <div className="mt-2 text-center text-[11px] md:text-[12px]">
                                    {item.title}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-300 my-3"></div>
                    <div className="text-[16px] text-[#222E44] mb-3">
                        {selectedItem.title}
                    </div>
                    <div className="mt-4">{selectedItem.component}</div>
                </div>
            ) : (
                // Desktop Layout
                <div>
                    <div className="flex gap-5 pt-2">
                        <div className="min-h-full w-[60%]">
                            {selectedItem.component}
                        </div>
                        <div className="bg-[#2E2B2B1A] w-[1px] h-screen"></div>
                        <div className="min-h-full w-[30%] p-5">
                            <ul className="text-[#222E44] text-[14px]">
                                {DataMenubar.map((item, index) => (
                                    <li
                                        key={index}
                                        className="cursor-pointer my-4"
                                        onClick={() => setSelectedItem(item)}
                                    >
                                        <div
                                            className={`w-[56px] h-[56px] flex items-center justify-center p-[8px] rounded-[15px] mx-auto ${
                                                selectedItem.title ===
                                                item.title
                                                    ? 'bg-primary'
                                                    : 'bg-blue-200'
                                            }`}
                                        >
                                            {item.icon(
                                                selectedItem.title ===
                                                    item.title
                                            )}
                                        </div>
                                        <div className="mt-2 mx-auto text-center">
                                            {item.title}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PopupCommon
