'use client'
import React, { useContext, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { Calendar, DateLocalizer, momentLocalizer } from 'react-big-calendar'
import EventComp from './MoriCustoms/EventComp/EventComp'
import CustomEventTooltip from './MoriCustoms/EventComp/CustomEventTooltip/CustomEventTooltip'
import CustomTimeSlot from './MoriCustoms/CustomTimeSlot/CustomTimeSlot'

import 'react-big-calendar/lib/addons/dragAndDrop/styles.css'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import './DefaultStyles/Sass/styles.scss'
import './Calendar.css'
import './hideHours.css'
import withDragAndDrop from './DefaultFiles/addons/dragAndDrop'
import * as dates from './DefaultFiles/Utils/dates'
import { useDispatch, useSelector } from 'react-redux'
import { FinalFormatShamsi, FinalMomentShamsi } from './MoriFuncs/shamsiFuncs'
import {
    FinalFormatGregorian,
    FinalMomentGregorian,
} from './MoriFuncs/gregorianFuncs'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import ThreeDayView from './CustomViews/ThreeDayView'
import NavCalendar from '../../Dashboard-Components/CalendarDashboard-Components/NavCalendar/NavCalendar'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import ShowDailySVG from '../../../images/dashboardImages/ShowDailySVG'
import Show3DaysSVG from '../../../images/dashboardImages/Show3DaysSVG'
import ShowWeeklySVG from '../../../images/dashboardImages/ShowWeeklySVG'
import SalonAddRemoveOrderInCalendar from './CompsInCalendar/SalonOrders/SalonAddRemoveOrderInCalendar'
import { changeOnSelectingDate } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import CustomToolbar from './MoriFuncs/CustomToolbar'
import OpenDropdownPersonnel from '../../Dashboard-Components/CalendarDashboard-Components/NavCalendar/OpenDropdownPersonnel'
import { doc } from 'prettier'
import jMoment from 'moment-jalaali'

const DragAndDropCalendar = withDragAndDrop(Calendar)

export default function Basic({
    whereIs,
    setCustomerForCanceling,
    handleOpenPopUp,
    setWhichPopUpShow,
    isOpenPopUp,
    setIsOpenPopUp,
    handleRemoveSelected,
    setSelectedTimeStamp,
    select,
    calendarTimeStamp,
    ...props
}) {
    const {
        salonID,
        finalData,
        isMobile,
        orders,
        blockingTimes,
        userRole,
        userAccess,
    } = useContext(BusinessDashboard)
    const convertReservationToEvent = (reservation) => ({
        id: reservation._id,
        title: reservation.orderedServices?.[0]?.name || 'رزرو',
        start: new Date(reservation.startTime * 1000),
        end: new Date(reservation.endTime * 1000),
        status: reservation.status,
        specialistID: reservation.orderedServices?.[0]?.specialistID,
        specialistName: reservation.orderedServices?.[0]?.specialistName || '',
        duration: reservation.orderedServices?.[0]?.duration || 0,
        price:
            reservation.orderedServices?.[0]?.Price.value ||
            reservation.totalPrice?.amount ||
            0,
        userName: reservation.userName,
        userEmail: reservation.email || reservation.user?.email || '',
    })

    const blockEvents = blockingTimes?.map((block) => ({
        id: `block-${block._id}`,
        title: block?.title || 'زمان مسدودی',
        start: new Date(block.startTime * 1000),
        end: new Date(block.endTime * 1000),
        allDay: false,
        resource: {
            type: 'blocking',
        },
    }))
    console.log({ blockingTimes, blockEvents })
    const [FullScreenCalendar, setFullScreenCalendar] = useState()
    const [ViewCalendar, setViewCalendar] = useState('day')

    const [isOpenPopUpSideBar, setIsOpenPopUpSideBar] = useState(false)
    const [selectedSideBar, setSelectedSideBar] = useState('')
    const [calendarEvents, setCalendarEvents] = useState([])
    const allEvents = [...orders, ...blockEvents]

    useEffect(() => {
        const mappedReservations =
            orders
                ?.filter(
                    (order) =>
                        order.status === 'pending' ||
                        order.status === 'confirmed'
                ) //
                .map(convertReservationToEvent) || []

        const blocks =
            blockingTimes?.map((block) => ({
                id: `block-${block._id}`,
                title: block?.title || 'زمان مسدودی',
                start: new Date(block.startTime * 1000),
                end: new Date(block.endTime * 1000),
                allDay: false,
                resource: {
                    type: 'blocking',
                },
            })) || []

        setCalendarEvents([...mappedReservations, ...blocks])
    }, [orders, blockingTimes])

    useEffect(() => {
        const removeTitleAttributes = () => {
            const eventElements = document.querySelectorAll('.rbc-event')
            eventElements.forEach((el) => el.removeAttribute('title'))
        }

        removeTitleAttributes()

        const observer = new MutationObserver(removeTitleAttributes)
        observer.observe(document.querySelector('.rbc-time-view'), {
            childList: true,
            subtree: true,
        })

        return () => observer.disconnect()
    }, [calendarEvents, ViewCalendar])

    const onSelectingDate = useSelector(
        (state) => state.SalonUserPanelReducer.onSelectingDate
    )

    const handleSpecialistPopUp = (e) => {
        if (e.currentTarget.lastChild.className.includes('hidden')) {
            e.currentTarget.lastChild.classList.replace('hidden', 'flex')
        } else {
            e.currentTarget.lastChild.classList.replace('flex', 'hidden')
        }
    }
    const handleOpenPopUpSideBar = () => {
        if (isOpenPopUpSideBar) {
            dispatch(changeOnSelectingDate(false))
            setIsOpenPopUpSideBar((prev) => !prev)
            setSelectedTimeStamp(undefined)
            setSelectedSideBar('')
        } else {
            setIsOpenPopUpSideBar((prev) => !prev)
        }
    }

    const CalnendarToolbarHandler = ({ toolbarProps }) => {
        const [selectedDropFilterItem, setSelectedDropFilterItem] =
            useState('allPersonnel')

        if (whereIs === 'DashBoardCalendar') {
            return (
                <>
                    <div className="fixed top-[20%] md:top-[11%] left-0 z-[100000000] w-[98%] md:w-[83%] md:m-2 lg:m-3 bg-white min-h-[200px]">
                        <div>
                            <NavCalendar
                                calendarTimeStamp={calendarTimeStamp}
                                toolbar={toolbarProps}
                                ViewCalendar={ViewCalendar}
                                setDefaultDate={setDefaultDate}
                                isOpenPopUp={isOpenPopUp}
                                setIsOpenPopUp={setIsOpenPopUp}
                                setSelectedTimeStamp={setSelectedTimeStamp}
                                onSelectingDate={onSelectingDate}
                                isOpenPopUpSideBar={isOpenPopUpSideBar}
                                handleOpenPopUpSideBar={handleOpenPopUpSideBar}
                                selectedSideBar={selectedSideBar}
                                setSelectedSideBar={setSelectedSideBar}
                                selectedDropFilterItem={selectedDropFilterItem}
                                setSelectedDropFilterItem={
                                    setSelectedDropFilterItem
                                }
                            />
                        </div>
                        <div>
                            <OpenDropdownPersonnel
                                toolbar={toolbarProps}
                                selectedDropFilterItem={selectedDropFilterItem}
                                setSelectedDropFilterItem={
                                    setSelectedDropFilterItem
                                }
                            />
                        </div>{' '}
                    </div>
                </>
            )
        } else return <CustomToolbar toolbar={toolbarProps} lng={lng} />
    }

    // const currentLng = currentLang()
    const currentLng = 'fa'
    const lng = FrontLang('login-register')

    const getMoment = (lng) => {
        if (lng === 'fa') return FinalMomentShamsi().moment
        return FinalMomentGregorian().moment
    }

    const momentLib = getMoment(currentLng)
    const [DefaultDate, setDefaultDate] = useState(momentLib().toDate())

    const localizer = momentLocalizer(momentLib)
    const formatsCalendar =
        currentLng === 'fa' ? FinalFormatShamsi : FinalFormatGregorian

    useEffect(() => {
        setDefaultDate(momentLib().toDate())
    }, [currentLng])

    const customMessages = {
        today: lng('today'),
        allDay: lng('today'),
        previous: lng('previous'),
        next: lng('next'),
        month: lng('month'),
        week: lng('week'),
        day: lng('day'),
        date: lng('Date'),
        time: lng('Time'),
        event: lng('Event'),
        agenda: lng('Agenda'),
    }

    const { min, max, views } = useMemo(() => {
        const now = new Date()
        const minWithMinutes = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            0,
            0,
            0
        )
        const maxWithMinutes = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            23,
            45,
            0
        )

        return {
            defaultDate: new Date(),
            min: minWithMinutes,
            max: maxWithMinutes,
            views: {
                month: true,
                day: true,
                week: true,
                agenda: false,
                threeDays: ThreeDayView,
            },
        }
    }, [])

    const dispatch = useDispatch()

    const onDoubleClickEvent = (e) => {
        console.log(e)
    }

    const CheckResizeDragActive = () => {
        return true
    }

    const onChangeMoveResizeHandler = (e) => {
        const Start = new Date(e.start)
        const StartTime = Math.floor(Start.getTime() / 1000)

        const End = new Date(e.end)
        const DeadLine = Math.floor(End.getTime() / 1000)
    }

    const handleSelectSlot = (e) => {
        if (e.action === 'click') return

        setWhichPopUpShow('chooseWhich')
        handleOpenPopUp()
    }

    const classNameHandler = () => {
        let className = 'CalendarWrapperMori'

        if (FullScreenCalendar) className += ' FullScreen'
        if (ViewCalendar === 'day') className += ' DayView'
        if (ViewCalendar === 'week') className += ' WeekView'
        if (ViewCalendar === 'threeDays') className += ' threeDays'

        return className
    }

    const [showTooltip, setShowTooltip] = useState(false)
    const [selectedEvent, setSelectedEvent] = useState(null)
    const [tooltipPosition, setTooltipPosition] = useState({})

    const handleEventMouseEnter = (event, e) => {
        if (event.resource?.type === 'blocking') {
            setShowTooltip(false)
            return
        }

        setSelectedEvent(event)

        const rect = e.currentTarget.getBoundingClientRect()
        const scrollY = window.scrollY || document.documentElement.scrollTop

        const position = {
            top: rect.top + scrollY + rect.height / 2 - 110,
            left: rect.left + rect.width / 2 - 175,
        }

        setTooltipPosition(position)
        setShowTooltip(true)
    }

    const handleEventMouseLeave = () => {
        setShowTooltip(false)
        setSelectedEvent(null)
    }

    const handleCloseTooltip = () => {
        setShowTooltip(false)
    }

    const handleNavigate = (newDate) => {
        setDefaultDate(newDate)
    }
    let customDayHeader = ({ date, localizer }) =>
        localizer.format(date, 'dddd DD')

    // DOM manipulate for adding day Date to header in day view
    useEffect(() => {
        if (ViewCalendar === 'day') {
            const calndarHeader = document.querySelector('.rbc-time-header')
            calndarHeader.style.display = 'flex'
            calndarHeader.style.justifyContent = 'center'
            calndarHeader.style.alignItems = 'center'

            const calendarHeaderContent = document.querySelector(
                '.rbc-time-header-content'
            )

            calendarHeaderContent.style.textAlign = 'center'
            calendarHeaderContent.style.padding = '10px 0'
            calendarHeaderContent.style.backgroundColor = '#eaf6ff'
            calendarHeaderContent.textContent = momentLib(DefaultDate).format(
                currentLng === 'fa' ? 'jDD dddd' : 'DD dddd'
            )
        }
    }, [ViewCalendar])

    const hasFullAccess =
        userRole === 'owner' ||
        (userRole === 'specialist' && userAccess === 'fullAccess')
    return (
        <div className={`${classNameHandler()} w-full relative z-0`} {...props}>
            <DragAndDropCalendar
                className={ViewCalendar === 'day' ? 'day-view-calendar' : ''}
                titleAccessor={() => ''}
                events={calendarEvents}
                date={DefaultDate}
                onNavigate={handleNavigate}
                localizer={localizer}
                max={max}
                min={min}
                showMultiDayTimes
                defaultView="day"
                step={15}
                timeslots={4}
                // dayLayoutAlgorithm={customDayLayoutAlgorithm}
                views={views}
                onView={(view) => setViewCalendar(view)}
                ViewCalendar={ViewCalendar}
                popup={true}
                onDoubleClickEvent={onDoubleClickEvent}
                startAccessor="start"
                endAccessor="end"
                style={{ minHeight: 600, width: '100%' }}
                messages={customMessages}
                formats={formatsCalendar}
                resizableAccessor={(e) => CheckResizeDragActive()}
                draggableAccessor={(e) => CheckResizeDragActive()}
                onEventDrop={onChangeMoveResizeHandler}
                onEventResize={onChangeMoveResizeHandler}
                selectable={false}
                customDayHeader={({ date, localizer }) =>
                    localizer.format(date, 'dddd DD MMMM YYYY')
                }
                eventPropGetter={(event) => {
                    if (event.resource?.type === 'blocking') {
                        return {
                            style: {
                                backgroundColor: '#DADCDF',
                                border: 'none',
                                padding: '2px',
                                opacity: 0.8,
                            },
                        }
                    }

                    return {
                        style: {
                            backgroundColor:
                                event.status === 'pending'
                                    ? '#D0E0F5'
                                    : '#D0E0F5',

                            border:
                                event.status === 'pending'
                                    ? ''
                                    : '2px solid #004096',
                            borderRadius: '5px',
                            padding: '2px',
                        },
                    }
                }}
                components={{
                    toolbar: (props) => (
                        <CalnendarToolbarHandler toolbarProps={props} />
                    ),
                    event: ({ event }) => {
                        return (
                            <div
                                className="custom-event-wrapper"
                                onMouseEnter={(e) =>
                                    handleEventMouseEnter(event, e)
                                }
                                // onClick={(e) => handleEventMouseEnter(event, e)}
                                onMouseLeave={handleEventMouseLeave}
                                style={{ height: '100%', width: '100%' }}
                            >
                                <EventComp event={event} />
                            </div>
                        )
                    },

                    timeSlotWrapper: (props) => (
                        <CustomTimeSlot
                            hasFullAccess={hasFullAccess}
                            handleOpenPopUp={handleOpenPopUp}
                            handleOpenPopUpSideBar={handleOpenPopUpSideBar}
                            select={select}
                            handleRemoveSelected={handleRemoveSelected}
                            isOpenPopUp={isOpenPopUp}
                            setIsOpenPopUp={setIsOpenPopUp}
                            setWhichPopUpShow={setWhichPopUpShow}
                            calendarTimeStamp={calendarTimeStamp}
                            setSelectedTimeStamp={setSelectedTimeStamp}
                            onSelectingDate={onSelectingDate}
                            calendarEvents={calendarEvents}
                            {...props}
                        />
                    ),
                }}
            />

            {showTooltip && selectedEvent && (
                <CustomEventTooltip
                    event={selectedEvent}
                    position={tooltipPosition}
                    onClose={handleCloseTooltip}
                    // handleOpenPopUp={handleOpenPopUp}
                />
            )}

            <SalonAddRemoveOrderInCalendar
                calendarTimeStamp={calendarTimeStamp}
                handleOpenPopUp={handleOpenPopUpSideBar}
                isOpenPopUp={isOpenPopUpSideBar}
                selected={selectedSideBar}
                setSelectedTimeStamp={setSelectedTimeStamp}
            />
        </div>
    )
}

Basic.propTypes = {
    localizer: PropTypes.instanceOf(DateLocalizer),
    showDemoLink: PropTypes.bool,
}
