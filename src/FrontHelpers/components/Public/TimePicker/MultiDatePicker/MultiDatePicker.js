import { useContext, useEffect, useRef, useState } from 'react'

import 'react-multi-date-picker/styles/layouts/mobile.css'
import './MultiDatePicker.css'

import DatePicker from 'react-multi-date-picker'
import TimePicker from 'react-multi-date-picker/plugins/time_picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import ArrowRightSVG from '../../../../images/dashboardImages/ArrowRightSVG'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import Calendar2SVG from '../../../../images/dashboardImages/Calendar2SVG'
import moment from 'moment-jalaali'

const MultiDatePicker = ({
    setTime,
    onlyInput,
    withBorder,
    withArrow,
    withCalendar,
    width,
    isNewReservation,
    inputClass,
    addPersonnel,
    isSel,
    calendarClass,
    isForty,
    birthDate
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const [value, setvalue] = useState(birthDate ? isSel : isSel || new Date())
    const [CalenderType, setCalenderType] = useState('fa')
    const [CalenderLocal, setCalenderLocal] = useState()

    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)

    useEffect(() => {
        const menuElement = document.getElementById('MoriNavMenu')

        if (isDatePickerOpen) {
            if (menuElement) {
                menuElement.style.setProperty('z-index', '0', 'important')
            }
        } else {
            if (menuElement) {
                menuElement.style.removeProperty('z-index')
            }
        }
    }, [isDatePickerOpen])

    const lng = FrontLang('dashboard')

    const DatePickerRef = useRef()

    // MoriNavMenu

    useEffect(() => {
        setCalenderType(persian)
        setCalenderLocal(persian_fa)
    }, [])

    const ChangeCalenderValueHandler = (e) => {
        // if (addPersonnel) {
        const jalaliDate = moment(e.toDate()).valueOf()
        setTime(jalaliDate)
        // }
        // else setTime(e.unix) اگه چند زبانه بود باید به این صورت باشه
    }
    const ChangeCalenderValueManuallyHandler = (date) => {
        setvalue(date)
        const timeStampInSeconds = Math.floor(date / 1000)
        setTime(timeStampInSeconds)
    }

    return (
        <div
            className={
                addPersonnel
                    ? `MoriDatePickerMulti inputBgTransparent flex items-center [&>div]:w-full [&>div>input]:w-full [&>div>input]:cursor-pointer justify-between border-[#E2E2E2] bg-mainWhite w-full mx-auto ${isForty ? "h-10" : "h-12"} text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`
                    : `MoriDatePickerMulti flex text-[12px] text-darkGray rounded-[3px] ${width} ${withBorder ? `border-[1px] ${isMobile ? 'border-primaryLess h-[40px]' : 'border-darkGrayLess h-[48px]'} !items-center justify-between inputBgTransparent` : ''}`
            }
        >
            {onlyInput ? null : (
                <div
                    onClick={() => {
                        const yesterday = new Date(value)
                        yesterday.setDate(yesterday.getDate() - 1)

                        ChangeCalenderValueManuallyHandler(yesterday)
                    }}
                    className={`cursor-pointer ${isMobile ? 'bg-transparent h-[40px]' : 'bg-mainWhite h-[48px]'} flex items-center border-[1px] border-mainSlate rounded-r-[100px] w-[32px] `}
                >
                    <ArrowRightSVG width="20" height="20" />
                </div>
            )}

            <DatePicker
                ref={DatePickerRef}
                value={value}
                onChange={ChangeCalenderValueHandler}
                format={addPersonnel ? 'YYYY/MM/DD' : 'YYYY/MM/DD HH:mm:ss'}
                calendar={CalenderType}
                locale={CalenderLocal}
                className="rmdp-mobile"
                style={{
                    background: `${isNewReservation ? 'transparent' : ''}`,
                    border: '1px solid #C3CAD9',
                    width: `${isMobile ? '120px' : ''}`,
                    height: `${isMobile ? '40px' : '48px'}`,
                }}
                calendarPosition="bottom-right"
                plugins={[<TimePicker position="right" hideSeconds />]}
                inputClass={inputClass ? inputClass : 'rmdp-input !m-0'}
                onOpen={() => setIsDatePickerOpen(true)}
                onClose={() => setIsDatePickerOpen(false)}
                placeholder='..../../..'
            >
                <div className="FirstBtnCalenderWrapper"></div>
            </DatePicker>

            {onlyInput ? null : (
                <>
                    <div
                        onClick={() =>
                            ChangeCalenderValueManuallyHandler(new Date())
                        }
                        className={`w-[40px]  border-[1px] flex justify-center items-center border-mainSlate ${isMobile ? 'bg-transparent h-[40px]' : 'bg-mainWhite h-[48px]'} `}
                    >
                        {lng('today')}
                    </div>
                    <div
                        onClick={() => {
                            const tomorrow = new Date(value)
                            tomorrow.setDate(tomorrow.getDate() + 1)

                            ChangeCalenderValueManuallyHandler(tomorrow)
                        }}
                        className={`cursor-pointer ${isMobile ? 'bg-transparent h-[40px]' : 'bg-mainWhite h-[48px]'} flex items-center border-[1px] border-mainSlate rounded-l-[100px] w-[32px] `}
                    >
                        <ArrowLeftNavSVG width="20" height="20" />
                    </div>
                </>
            )}

            {withArrow ? (
                <ArrowBottomSVG width="15" height="15" className="ml-1" />
            ) : null}
            {withCalendar ? (
                <Calendar2SVG
                    className={calendarClass ? calendarClass : `ml-2 ${isForty ? "mt-1.5" : "mt-2.5"}`}
                />
            ) : null}
        </div>
    )
}

export default MultiDatePicker
