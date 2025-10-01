import React, { useContext, useEffect, useRef, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import { useDispatch } from 'react-redux'
import { addSpecialListLeaves } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { toast } from 'react-toastify'
import BottomAngleSVG from '@src/FrontHelpers/images/dashboardImages/BottomAngleSVG'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import moment from 'moment-jalaali'
import { useMockData } from '@src/context/MockDataProvider'

const PopUpAddVacationTimeChild = ({
    handleClosePopUp,
    handleCloseFullPopUp,
    isPersonnel,
    date,
    specialist,
    handlePopUpAdd,
}) => {
    const { salonID, isMobile, finalData, setSidebarMobileZIndex } =
        useContext(BusinessDashboard)
    const { options } = useMockData()
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()
    const typeDropdownRef = useRef(null)
    const PerDropdownRef = useRef(null)
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [leaveTime, setLeaveTime] = useState(() => {
        if (date) {
            const currentYear = moment().jYear()
            const parsedDate = moment(
                `${date} ${currentYear}`,
                'jD jMMMM jYYYY'
            )
            if (parsedDate.isValid()) {
                return parsedDate.valueOf()
            }
        }
        return new Date().getTime()
    })
    const [SpecialistSelectedID, setSpecialistSelectedID] = useState(
        specialist._id || ''
    )
    const [isOpenPersonnel, setIsOpenPersonnel] = useState(false)
    const [LeavesFormData, setLeavesData] = useState({
        startTime: '00:00',
        endTime: '00:00',
        inLoop: false,
        description: '',
        personnelNames: isPersonnel || '',
        serviceType: '',
    })

    const generateTimeArray = () => {
        const times = []
        for (let hour = 0; hour < 24; hour++) {
            for (let minute = 0; minute < 60; minute += 5) {
                const formattedHour = hour.toString().padStart(2, '0')
                const formattedMinute = minute.toString().padStart(2, '0')
                times.push(`${formattedHour}:${formattedMinute}`)
            }
        }
        return times
    }

    const times = generateTimeArray()

    const changeLeavesDataHandler = (value, name, id) => {
        setLeavesData({
            ...LeavesFormData,
            [name]: value,
        })
        if (id) setSpecialistSelectedID(id)
    }
    const {
        startTime,
        endTime,
        inLoop,
        description,
        personnelNames,
        serviceType,
    } = LeavesFormData

    const sendLeavesTimeData = async () => {
        const Data = {
            body: {
                startTime,
                endTime,
                inLoop,
                personnelNames,
                leaveTime,
                serviceType,
            },
            salonID,
            specialistID: SpecialistSelectedID,
        }
        console.log(Data)
        if (description?.trim()) Data.description = description

        try {
            dispatch(addSpecialListLeaves(Data))
            toast.success(lng('theOperationWasSuccessful'))
        } catch (error) {
            console.log({ error })
            toast.error(lng('error'))
        } finally {
            handleClosePopUp()
            if (specialist) {
                handlePopUpAdd()
            }
            if (handleCloseFullPopUp) {
                handleCloseFullPopUp()
                setSidebarMobileZIndex('')
            }
        }
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                typeDropdownRef.current &&
                !typeDropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false)
            }
            if (
                PerDropdownRef.current &&
                !PerDropdownRef.current.contains(event.target)
            ) {
                setIsOpenPersonnel(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    return (
        <div
            className={`w-full !p-5 ${isMobile ? 'overflow-y-scroll h-[390px] overflow-x-hidden' : ''}`}
        >
            <div
                className={`flex justify-between items-center gap-3 w-full ${isMobile ? 'flex-col mt-4 px-5 ' : 'flex-row'}`}
            >
                <div
                    className={`w-full flex flex-col gap-2 text-[13px] ${isMobile ? 'mb-4' : ''}`}
                >
                    <div>{lng('personnelName')}</div>
                    <div
                        ref={PerDropdownRef}
                        onClick={() => setIsOpenPersonnel((prev) => !prev)}
                        className={`relative border-[#E7E7E7] bg-mainWhite w-full mx-auto h-[43px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border text-[12px]' : '  bg-mainWhite border'}`}
                    >
                        <div
                            className={`flex h-[40px] justify-between text-[12px] items-center px-2 ${isMobile ? 'w-full' : 'w-full'}`}
                        >
                            <span>
                                {LeavesFormData?.personnelNames || '.....'}
                            </span>
                            {isOpenPersonnel ? (
                                <ArrowTopSVG width="17" height="17" />
                            ) : (
                                <ArrowBottomSVG width="17" height="17" />
                            )}
                        </div>
                        <div>
                            {isOpenPersonnel && (
                                <ul className="absolute z-[40] top-[50px] right-0 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg">
                                    {finalData[0]?.Specialists?.map((item) => (
                                        <li
                                            onClick={() =>
                                                changeLeavesDataHandler(
                                                    item.FullName,
                                                    'personnelNames',
                                                    item._id
                                                )
                                            }
                                            key={item._id}
                                            className="w-full py-2 flex items-center hover:bg-primaryLess cursor-pointer px-5 text-[12px]"
                                        >
                                            {item.FullName}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
                <div
                    className={`w-full flex flex-col gap-2 ${isMobile ? 'mb-4' : ''}`}
                >
                    <p className={`text-[13px] ${isMobile ? '' : 'mx-2'}`}>
                        {lng('typeOfService')}
                    </p>
                    <div className="relative w-full" ref={typeDropdownRef}>
                        <button
                            type="button"
                            onClick={() => setDropdownOpen((prev) => !prev)}
                            className={`border-[#E7E7E7] bg-mainWhite w-full text-[12px] mx-auto h-[43px] flex items-center justify-between pr-3 pl-0.5 rounded-lg cursor-default border ${
                                isMobile ? '' : 'bg-mainWhite'
                            }`}
                        >
                            {options.find(
                                (opt) =>
                                    opt.value === LeavesFormData.serviceType
                            )?.value || '...'}

                            <BottomAngleSVG width="14" height="14" />
                        </button>
                        {dropdownOpen && (
                            <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg">
                                {options.map((option) => (
                                    <li
                                        key={option.value}
                                        onClick={() => {
                                            if (option.disabled) return
                                            changeLeavesDataHandler(
                                                option.value,
                                                'serviceType'
                                            )

                                            setDropdownOpen(false)
                                        }}
                                        className={`px-3 py-2 flex items-center ${
                                            option.disabled
                                                ? 'text-black'
                                                : 'text-[#444] cursor-pointer hover:bg-[#E1E1E1]'
                                        }`}
                                        style={{
                                            fontSize: option.disabled
                                                ? '19px'
                                                : '15px',
                                        }}
                                    >
                                        {!option.disabled && (
                                            <span className="w-1 h-1 rounded-full border border-black ml-2"></span>
                                        )}
                                        <span>{option.value}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
            <div
                className={`flex items-center gap-3 mt-5 ${isMobile ? 'flex-col w-full px-5' : 'justify-between'}`}
            >
                <div className="w-full md:w-1/2 [&>div]:!border [&>div]:!mb-[3px] [&>div]:!h-[43px] [&>div>div]:!h-[43px] [&>div>div]:!flex [&>div>div]:items-center [&>div>div>input]:!border-none [&>div>div>input]:!w-full [&>div>div>input]:!h-full">
                    <p className="mb-2 text-[13px]">
                        {lng('theDateOfTheHoliday')}
                    </p>
                    <MultiDatePicker
                        isSel={leaveTime}
                        setTime={setLeaveTime}
                        onlyInput
                        withBorder
                        withCalendar
                        addPersonnel
                        width="w-[100%]"
                        inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg"
                    />
                </div>
                <div className="flex items-center justify-center gap-2 w-full md:w-1/2">
                    <div className="relative w-full md:w-1/2">
                        <h3 className="mb-2 text-[13px]">{lng('TimeStart')}</h3>
                        <select
                            className={`border-[#E7E7E7] bg-mainWhite text-right w-full mx-auto h-[43px] px-3 rounded-lg text-[12px] ${isMobile ? 'border' : 'bg-mainWhite  border'}`}
                            name="startTime"
                            id="startTime"
                            onChange={(e) =>
                                changeLeavesDataHandler(
                                    e.target.value,
                                    'startTime'
                                )
                            }
                        >
                            {times?.map((time, index) => (
                                <option key={index} value={time}>
                                    {time}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="relative w-full md:w-1/2">
                        <h3 className="mb-2 text-[13px]">{lng('TimeEnd')}</h3>
                        <select
                            className={`border-[#E7E7E7] bg-mainWhite text-right w-full mx-auto h-[43px] px-3 rounded-lg text-[12px] ${isMobile ? 'border' : 'bg-mainWhite  border'}`}
                            name="endTime"
                            id="endTime"
                            onChange={(e) =>
                                changeLeavesDataHandler(
                                    e.target.value,
                                    'endTime'
                                )
                            }
                        >
                            {times?.map((time, index) => (
                                <option key={index} value={time}>
                                    {time}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full px-5 md:px-0">
                <div>
                    <div>
                        <input
                            type="checkbox"
                            id="repetition"
                            className="hidden"
                            value={LeavesFormData.inLoop}
                            onChange={(e) =>
                                changeLeavesDataHandler(
                                    e.target.checked,
                                    'inLoop'
                                )
                            }
                        />
                        <label
                            htmlFor="repetition"
                            className="cursor-pointer flex items-center gap-2 relative w-[80px] mt-7 mb-2"
                        >
                            <span className="w-6 h-6 border border-[#E7E7E7] rounded-md"></span>
                            <div className="bg-white absolute right-6 pr-3 w-[60px]">
                                {lng('repetition')}
                            </div>
                        </label>
                    </div>
                    <div className="w-full flex items-center justify-between mb-3 mt-5">
                        <h3>
                            {lng('description')} <Optional />
                        </h3>
                    </div>
                    <textarea
                        className={`border-[#E7E7E7] bg-mainWhite w-full mx-auto h-[120px] p-3 text-graySlate placeholder:text-[#808080] resize-none rounded-lg text-[12px] border ${isMobile ? '' : '  bg-mainWhite'}`}
                        placeholder={lng('addDescribe')}
                        name="description"
                        onChange={(e) =>
                            changeLeavesDataHandler(
                                e.target.value,
                                'description'
                            )
                        }
                        value={LeavesFormData.description}
                    />
                </div>
            </div>
            <span className="flex items-center gap-2 text-[12px] mt-8 text-[#4E4E4E]">
                <span className="text-primary">{lng('onlineReserve')}</span>{' '}
                {lng('notPossibleDuringRestTime')}
            </span>
            <div className="flex justify-center items-center mt-5 gap-6">
                <div
                    className="py-2 w-[100px] text-center text-[14px] border border-[#E7E7E7] rounded-full cursor-pointer"
                    onClick={handleClosePopUp}
                >
                    {lng('determent')}
                </div>
                <div
                    className="py-2 w-[100px] text-center text-[14px] bg-[#004096] text-white rounded-full cursor-pointer"
                    onClick={sendLeavesTimeData}
                >
                    {lng('add')}
                </div>
            </div>
        </div>
    )
}

export default PopUpAddVacationTimeChild
