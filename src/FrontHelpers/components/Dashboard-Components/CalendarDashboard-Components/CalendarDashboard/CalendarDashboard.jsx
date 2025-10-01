'use client'

import React, { useContext, useState } from 'react'
import './CalendarDashboard.css'
import Calendar from '../../../Public/Calenadr/Calendar'
import { useSelector } from 'react-redux'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const CalendarDashboard = ({
    handleOpenPopUp,
    isOpenPopUp,
    select,
    setWhichPopUpShow,
    handleRemoveSelected,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const [selectedTimeStamp, setSelectedTimeStamp] = useState()

    return (
        <div
            className={`absolute home ${isMobile ? 'w-full top-[20%]' : 'w-[80%] right-[18%] top-[15%]'}`}
        >
            <div className="relative calendar flex w-full min-h-screen">
                <Calendar
                    calendarTimeStamp={selectedTimeStamp}
                    whereIs={'DashBoardCalendar'}
                    isOpenPopUp={isOpenPopUp}
                    setWhichPopUpShow={setWhichPopUpShow}
                    handleOpenPopUp={handleOpenPopUp}
                    handleRemoveSelected={handleRemoveSelected}
                    select={select}
                    setSelectedTimeStamp={setSelectedTimeStamp}
                    selectedTimeStamp={selectedTimeStamp}
                />
            </div>
        </div>
    )
}

export default CalendarDashboard
