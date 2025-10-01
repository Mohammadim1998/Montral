import React, { useState } from 'react'
import './TodayNav.css'
import ArrowRightSVG from '../../../images/dashboardImages/ArrowRightSVG'
import ArrowLeftNavSVG from '../../../images/dashboardImages/ArrowLeftNavSVG'
import CalendarNav from '../../Dashboard-Components/CalendarDashboard-Components/CalendarNav/CalendarNav'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import MultiDatePicker from '../../Public/TimePicker/MultiDatePicker/MultiDatePicker'

const TodayNav = ({ onOpenCalendar, isOpenCalendar }) => {
    const lng = FrontLang('dashboard')

    const [Time, setTime] = useState()

    return (
        <div className="flex font-bold text-[14px] text-darkGray">
            <div className="cursor-pointer bg-mainWhite flex border-[1px] border-mainSlate rounded-r-[100px] w-[32px] h-[42px]">
                <ArrowRightSVG />
            </div>
            <MultiDatePicker setTime={setTime} />
            {/* {isOpenCalendar && <CalendarNav />} */}
            <div className="bg-mainWhite w-[66px] h-[42px] border-[1px] flex justify-center items-center border-mainSlate ">
                {lng('today')}
            </div>
            <div className="cursor-pointer bg-mainWhite flex border-[1px] border-mainSlate rounded-l-[100px] w-[32px] h-[42px]">
                <ArrowLeftNavSVG />
            </div>
        </div>
    )
}

export default TodayNav
