import React, { useEffect, useState } from 'react'
import CustomTimeSlotTooltip from './Tooltip/CustomTimeSlotTooltip'
import './CustomTimeSlot.css'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const CustomTimeSlot = ({
    children,
    value,
    resource,
    handleOpenPopUp,
    handleRemoveSelected,
    select,
    isOpenPopUp,
    setIsOpenPopUp,
    setWhichPopUpShow,
    setSelectedTimeStamp,
    handleOpenPopUpSideBar,
    calendarEvents,
    hasFullAccess,
}) => {
    if (resource === undefined) return children
    const [OnHover, setOnHover] = useState(false)
    const [OnClicked, setOnClick] = useState(null) //timestamp or null

    const [calendarTimeStamp, setCalendarTimeStamp] = useState()
    const onSelectingDate = useSelector(
        (state) => state.SalonUserPanelReducer.onSelectingDate
    )

    const timestamp = Math.floor(new Date(value).getTime() / 1000)
    const isClicked = OnClicked === timestamp //condition for open just one timeslot

    const onClickHandler = () => {
        if (!hasFullAccess) return
        const timestamp = Math.floor(new Date(value).getTime() / 1000)
        console.log('my log for checking status', {
            OnClicked,
            isClicked,
            timestamp,
            value,
            x: new Intl.DateTimeFormat('fa-IR', {
                hour: '2-digit',
                minute: '2-digit',
            }).format(timestamp),
        })
        const isInsideAnyReservation = calendarEvents?.some((event) => {
            const start =
                typeof event.start === 'number'
                    ? event.start
                    : Math.floor(new Date(event.start).getTime() / 1000)

            const end =
                typeof event.end === 'number'
                    ? event.end
                    : Math.floor(new Date(event.end).getTime() / 1000)

            return timestamp >= start && timestamp < end
        })

        if (isInsideAnyReservation) {
            toast.error('این زمان در یک نوبت قبلی قرار دارد.')
            return
        }

        setSelectedTimeStamp(timestamp)
        setCalendarTimeStamp(timestamp)
        console.log({ onSelectingDate, timestamp })
        if (onSelectingDate) return

        setOnClick(timestamp)
    }

    const isReserved = calendarEvents?.some((event) => {
        return value >= event.start && value < event.end
    })

    let year = value.getFullYear()
    let month = value.getMonth() + 1
    let day = value.getDate()

    let hour = value.getHours()
    let minute = value.getMinutes()

    month = month < 10 ? '0' + month : month
    day = day < 10 ? '0' + day : day
    hour = hour < 10 ? '0' + hour : hour
    minute = minute < 10 ? '0' + minute : minute

    let formattedDateTime = hour + ':' + minute

    return (
        <React.Fragment>
            <div
                onMouseOver={(e) => setOnHover(true)}
                onMouseLeave={(e) => setOnHover(false)}
                onClick={(e) => onClickHandler()}
                // className={`CustomTimeSlot ${OnClicked ? 'clicked' : null}`}
                className={`CustomTimeSlot ${isClicked ? 'clicked' : ''} ${isReserved ? 'reserved-slot' : ''}`}
            >
                {OnHover || isClicked ? <span>{formattedDateTime}</span> : null}
            </div>
            {isClicked && !onSelectingDate ? (
                <CustomTimeSlotTooltip
                    handleOpenPopUp={handleOpenPopUp}
                    handleRemoveSelected={handleRemoveSelected}
                    isOpenPopUp={isOpenPopUp}
                    setIsOpenPopUp={setIsOpenPopUp}
                    setOnClick={setOnClick}
                    select={select}
                    formattedDateTime={formattedDateTime}
                    setWhichPopUpShow={setWhichPopUpShow}
                    setSelectedTimeStamp={setSelectedTimeStamp}
                    slotDate={value}
                    calendarTimeStamp={calendarTimeStamp}
                    handleOpenPopUpSideBar={handleOpenPopUpSideBar}
                />
            ) : null}
        </React.Fragment>
    )
}

export default CustomTimeSlot
