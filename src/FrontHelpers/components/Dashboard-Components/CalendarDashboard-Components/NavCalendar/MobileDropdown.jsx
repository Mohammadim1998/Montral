// MobileDropdown.jsx
import React from 'react'
import { createPortal } from 'react-dom'
import ShowDailySVG from '@src/FrontHelpers/images/dashboardImages/ShowDailySVG'
import Show3DaysSVG from '@src/FrontHelpers/images/dashboardImages/Show3DaysSVG'
import ShowWeeklySVG from '@src/FrontHelpers/images/dashboardImages/ShowWeeklySVG'
import CloseCircle from '@src/FrontHelpers/images/dashboardImages/CloseCircle'

const MobileDropdown = ({ onClose, toolbar, lng }) => {
    return createPortal(
        <>
            {/* اورلی */}
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black bg-opacity-40 z-[99]"
            ></div>

            <div className="fixed bottom-0 left-0 w-full h-[200px] bg-white z-[100] rounded-t-xl shadow-xl text-darkGray text-[14px]">
                <button
                    onClick={onClose}
                    className="absolute top-3 left-4 cursor-pointer"
                >
                    <CloseCircle width="24" height="24" stroke="#004096" />
                </button>

                <div className="flex flex-col w-full items-center gap-4 p-8">
                    <div
                        onClick={() => {
                            toolbar.onView('day')
                            onClose()
                        }}
                        className="flex items-center w-full h-[30px] gap-2 pb-2 cursor-pointer hover:text-primary border-b-[1px] border-[#EEEEEE]"
                    >
                        <ShowDailySVG width="24" height="24" />
                        {lng('day') || 'نمایش روزانه'}
                    </div>
                    <div
                        onClick={() => {
                            toolbar.onView('threeDays')
                            onClose()
                        }}
                        className="flex items-center w-full h-[30px] gap-2 pb-2 cursor-pointer hover:text-primary border-b-[1px] border-[#EEEEEE]"
                    >
                        <Show3DaysSVG width="24" height="24" />
                        {lng('threeDays') || 'نمایش سه روزانه'}
                    </div>
                    <div
                        onClick={() => {
                            toolbar.onView('week')
                            onClose()
                        }}
                        className="flex items-center w-full h-[30px] gap-2 pb-2 cursor-pointer hover:text-primary border-b-[1px] border-[#EEEEEE]"
                    >
                        <ShowWeeklySVG width="24" height="24" />
                        {lng('Week') || 'نمایش هفتگی'}
                    </div>
                    <div className="flex items-center w-full h-[30px] gap-2 pb-2 cursor-pointer hover:text-primary border-b-[1px] border-[#EEEEEE]">
                        زمان مرخصی
                    </div>
                </div>
            </div>
        </>,
        document.body // 🔥 این مهم‌ترین بخشه
    )
}

export default MobileDropdown
