'use client'
import React, { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import { addBlockingTimeAction } from '../../../../../redux/UserPanel/Blockings/BlockingActions'
//images
import CloseCircle from '../../../../../images/dashboardImages/CloseCircle'
//date picker
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import DatePicker from 'react-multi-date-picker'
//components
import RepeatSelect from './RepeatSelect/RepeatSelect'
import InputField from './InputField/InputField'
import TimeSelect from './TimeSelect/TimeSelect'
import { toast } from 'react-toastify'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const convertToUnixTimestamp = (dateObject, timeString) => {
    console.log(timeString)
    const [hours, minutes] = timeString.split(':').map(Number)
    const date = dateObject.toDate()
    date.setHours(hours, minutes, 0, 0)
    return Math.floor(date.getTime() / 1000)
}

const LeftSidePopUpBlockingTime = ({ handleOpenPopUp }) => {
    const dispatch = useDispatch()
    const { salonID, blockingTimes } = useContext(BusinessDashboard)
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!title || !selectedDate || !startTime || !endTime) {
            toast.error('لطفاً تمام فیلدها را پر کنید')
            return
        }

        const startTimestamp = convertToUnixTimestamp(
            selectedDate,
            startTime?.value
        )
        const endTimestamp = convertToUnixTimestamp(
            selectedDate,
            endTime?.value
        )

        try {
            await dispatch(
                addBlockingTimeAction({
                    body: {
                        title,
                        startTime: startTimestamp,
                        endTime: endTimestamp,
                        repeat: repeat?.value ?? none,
                        salonId: salonID,
                    },
                })
            )

            toast.success('تایم مسدودی با موفقیت ثبت شد')
            console.log('😎', blockingTimes)
            handleOpenPopUp()
        } catch (error) {
            toast.error('خطا در ثبت تایم مسدودی')
            console.error(error)
        }
    }

    const lng = FrontLang('dashboard')
    const [calendarType, setCalendarType] = useState('fa')
    const [calendarLocale, setCalendarLocale] = useState()
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')
    const [repeat, setRepeat] = useState('none')
    const [selectedDate, setSelectedDate] = useState(null)
    const [title, setTitle] = useState('')

    useEffect(() => {
        setCalendarType(persian)
        setCalendarLocale(persian_fa)
    }, [])

    return (
        <div className="px-12 py-5 !min-h-screen w-full flex flex-col">
            <div className="w-full h-[50px] pb-1 border-b-[2px] border-[#2E2B2B1A] flex justify-end items-center">
                <div
                    className="cursor-pointer"
                    onClick={(e) => handleOpenPopUp()}
                >
                    <CloseCircle width="40" height="40" stroke="#004096" />
                </div>
            </div>

            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="text-[24px] text-darkGray py-[38px] ">
                        {lng('blockingTime')}
                    </h3>
                    <form className="flex flex-col gap-8">
                        <div className="flex flex-col ">
                            <label className="text-[#8C8C8C] text-[16px] font-medium">
                                {lng('title')}
                            </label>
                            <input
                                id="blockingTitle"
                                label={lng('title')}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className={`w-full border rounded-[6px] p-2 mt-2 bg-transparent h-[40px]`}
                            />
                        </div>
                        <div className="flex flex-col ">
                            <label className="text-[#8C8C8C] text-[16px] font-medium">
                                {lng('DateWord')}
                            </label>
                            <DatePicker
                                format="YYYY/MM/DD"
                                calendar={calendarType}
                                locale={calendarLocale}
                                placeholder={lng('date')}
                                value={selectedDate}
                                onChange={setSelectedDate}
                                inputClass="px-4 text-[#8C8C8C] bg-transparent border w-full placeholder:text-[#8C8C8C] rounded-[6px] h-[40px] mt-2"
                            />
                        </div>

                        <div className="flex justify-between w-full text-[#8C8C8C] gap-4">
                            <div className="w-1/2">
                                <TimeSelect
                                    id="timeStart"
                                    label={lng('TimeStart')}
                                    value={startTime}
                                    setStartTime={setStartTime}
                                />
                            </div>
                            <div className="w-1/2">
                                <TimeSelect
                                    id="timeEnd"
                                    label={lng('TimeEnd')}
                                    value={endTime}
                                    setStartTime={setEndTime}
                                />
                            </div>
                        </div>

                        <RepeatSelect
                            id="repeat"
                            label={lng('repetition')}
                            value={repeat}
                            setRepeat={setRepeat}
                            onChange={(e) => setRepeat(e.target.value)}
                        />
                    </form>
                </div>

                <div className="pt-8">
                    <button
                        onClick={handleSubmit}
                        type="submit"
                        className="bg-primaryLess text-graySlate px-4 py-2 rounded-[20px] w-full h-[40px]"
                    >
                        {lng('record')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LeftSidePopUpBlockingTime
