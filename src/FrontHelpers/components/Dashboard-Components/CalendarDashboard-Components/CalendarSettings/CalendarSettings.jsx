import React, { useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import ProgressBarZoomCalendar from '../../../Public/ProgressBarZoomCalendar/ProgressBarZoomCalendar'

const CalendarSettings = ({ handleOpenPopUp }) => {
    const lng = FrontLang('dashboard')
    const [progress, setProgress] = useState(0)

    const handleClick = () => {
        if (progress < 100) {
            setProgress((prevProgress) => prevProgress + 10)
        }
    }
    return (
        <div className="py-6 px-10 mx-auto w-full relative z-[30] text-darkGray">
            <div className="flex h-[50px] justify-end gap-[200px] items-center">
                <p className="font-bold mb-3 text-center h-[28px] text-darkGray text-[18px] leading-[37px]">
                    {lng('calendarSettings')}
                </p>
                <div
                    className="cursor-pointer flex justify-end "
                    onClick={() => {
                        handleOpenPopUp()
                    }}
                >
                    <CloseCircle width="35" height="35" stroke="#5d38de" />
                </div>
            </div>
            <div className="w-full h-[1px] bg-midSlate m-2"></div>
            <div className="p-3 progressBar">
                <p className="text-[24px] tracking-[.5px] font-semibold my-8">
                    {lng('ZoomInCalendar')}
                </p>
                <ProgressBarZoomCalendar
                    progress={progress}
                    handleClick={handleClick}
                />
            </div>
            <div className="flex justify-between my-8 p-3 font-semibold">
                <p>{lng('larg')}</p>
                <p>{lng('small')}</p>
            </div>
            <div className="w-full h-[1px] bg-midSlate m-2"></div>
            <div className="p-3">
                <p className="font-semibold my-5">
                    {lng('quickAccessFromMap')}
                </p>
                <img
                    className="my-8"
                    src="/icon/page/FrameSetting.png"
                    alt="frameSetting"
                />
            </div>
            <div className="p-3">
                <button className="bg-primary text-mainWhite rounded-[20px] text-[12px] w-[150px] h-[40px] ">
                    {lng('applyChanges')}
                </button>
            </div>
            <div className="absolute bottom-32 -left-10 w-[400px] h-[400px]">
                <img src="/icon/page/settingImage.png" />
            </div>
        </div>
    )
}

export default CalendarSettings
