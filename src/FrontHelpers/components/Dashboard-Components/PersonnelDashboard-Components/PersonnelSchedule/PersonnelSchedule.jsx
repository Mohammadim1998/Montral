import { useContext, useEffect, useRef, useState } from 'react'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import AddButtonPersonnelSchedule from '../AddButtonPersonnelSchedule/AddButtonPersonnelSchedule'
import PopUpChange from './PopUps/PopUpChange'
import PopUpAddShiftSchedule from './PopUps/PopUpAddShiftSchedule'

import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import EditSVG from '../../../../images/dashboardImages/EditSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import AddScheduleSVG from '../../../../images/dashboardImages/AddScheduleSVG'
import './PersonnelSchedule.css'
import ArrowLeftBlack from '../../../../images/dashboardImages/ArrowLeftBlack'
import moment from 'moment-jalaali'
import AddSquare2SVG from '@src/FrontHelpers/images/dashboardImages/AddSquare2SVG'
import Calendar3SVG from '@src/FrontHelpers/images/dashboardImages/Calendar3SVG'
import PopUpAddVacationTime from '../PopUpAddVacationTime/PopUpAddVacationTime'
import PopUpAddVacationTimeChild from '../PopUpAddVacationTimeChild/PopUpAddVacationTimeChild'
import EditFrameSVG from '@src/FrontHelpers/images/dashboardImages/EditFrameSVG'
import DeleteSVG3 from '@src/FrontHelpers/images/dashboardImages/DeleteSVG3'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import { editSpecialListMember } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'

const PersonnelSchedule = ({
    selected,
    setSelected,
    handleOpenPopUp,
    btnText,
    handleOpenBottomPopUp,
    handleRemoveSelectedOption,
}) => {
    const {
        isMobile,
        finalData,
        setDefaultSubItem,
        setSelectedItemSide,
        setIsOpenPopUpPersonnelMobile,
        salonID,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()
    const [finalDataState, setFinalDataState] = useState([])
    const [dates, setDates] = useState([])
    const [selectedSpecialist, setSelectedSpecialist] = useState(null)
    const [imageError, setImageError] = useState({})

    const [SelectedAdd, setSelectedAdd] = useState('')
    const [SelectedAddPopUp, setSelectedAddPopUp] = useState('')
    const [isOpenPopUpAdd, setIsOpenPopUpAdd] = useState(false)
    const handlePopUpAdd = (e) => {
        setIsOpenPopUpAdd((prev) => !prev)
        if (e) {
            setSelectedAddPopUp(e.currentTarget.nextElementSibling)
            setSelectedAdd(e.currentTarget.firstChild)
            e.currentTarget.nextElementSibling.classList.toggle('hidden')
            e.currentTarget.firstChild.classList.toggle('[&>*]:fill-white')
            e.currentTarget.firstChild.classList.toggle('z-[70]')
        } else {
            SelectedAddPopUp.classList.toggle('hidden')
            SelectedAdd.classList.toggle('[&>*]:fill-white')
            SelectedAdd.classList.remove('z-[70]')
        }
    }
    const [isEditPersonnelPopUp, setIsEditPersonnelPopUp] = useState(false)
    const [isOpenPopUpChange, setIsOpenPopUpChange] = useState(false)
    const [addShiftSchedule, setAddShiftSchedule] = useState(false)
    const [addDowntime, setAddDowntime] = useState(false)
    const [isAdded, setIsAdded] = useState(false)
    const [openEditDropdownId, setOpenEditDropdownId] = useState(null)
    const editDropdownRef = useRef({})

    const handleEditDropdown = (specialistId, e) => {
        setOpenEditDropdownId((prev) =>
            prev === specialistId ? null : specialistId
        )
    }

    const handleDeleteShift = async (specialistId) => {
        try {
            const Data = {
                body: { Settings: { workingDays: [] } },
                salonID,
                specialistID: specialistId,
            }
            await dispatch(editSpecialListMember(Data))
            toast.success(lng('theOperationWasSuccessful'))
            setFinalDataState((prev) =>
                prev.map((specialist) =>
                    specialist._id === specialistId
                        ? {
                              ...specialist,
                              Settings: {
                                  ...specialist.Settings,
                                  workingDays: [],
                              },
                          }
                        : specialist
                )
            )
            setOpenEditDropdownId(null)
        } catch (error) {
            console.error('Error clearing working days:', error)
            toast.error(lng('error'))
        }
    }
    const handleOpenPopUpChange = () => {
        setIsOpenPopUpChange((prev) => !prev)
    }
    const handleAddShiftSchedule = (specialist, specialistName, day, date) => {
        setAddShiftSchedule((prev) => !prev)
        setSelectedSpecialist({ specialist, name: specialistName, day, date })
    }
    const handleAddDowntime = () => {
        setAddDowntime((prev) => !prev)
    }

    const daysOfWeek = [
        'شنبه',
        'یکشنبه',
        'دوشنبه',
        'سه‌شنبه',
        'چهارشنبه',
        'پنجشنبه',
        'جمعه',
    ]
    useEffect(() => {
        setFinalDataState(finalData[0]?.Specialists)
    }, [finalData])
    const ShowDaysInMobile = (e) => {
        if (isMobile) {
            if (
                e.currentTarget.firstChild.lastChild.className.baseVal.includes(
                    'rotate-180'
                )
            ) {
                e.currentTarget.firstChild.lastChild.classList.replace(
                    'rotate-180',
                    'rotate-0'
                )
                e.currentTarget.nextElementSibling.classList.toggle('hidden')
            } else {
                e.currentTarget.firstChild.lastChild.classList.replace(
                    'rotate-0',
                    'rotate-180'
                )
                e.currentTarget.nextElementSibling.classList.toggle('hidden')
            }
        }
    }
    const pageHandler = () => {
        setSelectedItemSide('members')
        setDefaultSubItem('members')
        setIsOpenPopUpPersonnelMobile(true)
    }

    function getTimeDifference(startTime, endTime) {
        if (!startTime || !endTime) {
            console.error('Error: startTime or endTime is undefined!', {
                startTime,
                endTime,
            })
            return 0
        }
        const [startHour, startMinute] = startTime.split(':').map(Number)
        const [endHour, endMinute] = endTime.split(':').map(Number)

        const startTotalMinutes = startHour * 60 + startMinute
        const endTotalMinutes = endHour * 60 + endMinute
        const diffMinutes = endTotalMinutes - startTotalMinutes

        return diffMinutes
    }

    const getTotalWorkingHours = (workingDays) => {
        let totalMinutes = 0
        workingDays.forEach((day) => {
            if (!day.startTime || !day.endTime) {
                return
            }

            totalMinutes += getTimeDifference(day.startTime, day.endTime)
        })

        const hours = Math.floor(totalMinutes / 60)
        const minutes = totalMinutes % 60

        return `${hours}${minutes == 0 ? '' : `:${minutes}`}`
    }

    const getTotalHoursPerDay = (day, specialists) => {
        let totalMinutes = 0
        if (Array.isArray(specialists)) {
            specialists?.forEach((specialist) => {
                const workingDay = specialist?.Settings?.workingDays?.find(
                    (workDay) => workDay.weekdayName === day
                )
                if (workingDay) {
                    totalMinutes += getTimeDifference(
                        workingDay.startTime,
                        workingDay.endTime
                    )
                }
            })
        }
        const hours = Math.floor(totalMinutes / 60)
        const minutes = totalMinutes % 60
        return `${hours}${minutes == 0 ? '' : `:${minutes}`}`
    }

    const handleEditPersonnelPopUp = () => {
        setIsEditPersonnelPopUp(!isEditPersonnelPopUp)
    }

    const handleEditPersonnel = (specialist) => {
        setSelectedSpecialist(specialist)
        handleEditPersonnelPopUp()
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                openEditDropdownId &&
                editDropdownRef.current[openEditDropdownId] &&
                !editDropdownRef.current[openEditDropdownId].contains(
                    event.target
                )
            ) {
                setOpenEditDropdownId(null)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [openEditDropdownId])

    useEffect(() => {
        if (finalDataState?.length) {
            const totalWork = finalDataState?.map((spc) =>
                getTotalWorkingHours(spc.Settings.workingDays)
            )
        }
    }, [finalDataState])

    useEffect(() => {
        const today = moment().startOf('week')
        const weekDates = daysOfWeek.map((_, index) =>
            today.clone().add(index, 'days').format('jD jMMMM')
        )
        setDates(weekDates)
    }, [])

    useEffect(() => {
        setIsAdded(false)
    }, [isOpenPopUpChange, isOpenPopUpAdd])

    return (
        <>
            {!isAdded ? (
                <div
                    onClick={(e) => {
                        if (isOpenPopUpChange) handleOpenPopUpChange()
                        else if (addShiftSchedule)
                            handleAddShiftSchedule({}, '', '', '')
                        else if (addDowntime) handleAddDowntime()
                        else if (isOpenPopUpAdd) handlePopUpAdd()
                    }}
                    className={`${isOpenPopUpChange || isOpenPopUpAdd || addShiftSchedule || addDowntime ? `OverlayMori ${addShiftSchedule || addDowntime ? '!z-[71]' : '!z-[70]'}` : ''}`}
                ></div>
            ) : null}
            <div className="relative md:pt-10 w-full md:w-[96%] mx-auto pb-32 md:pb-0">
                <div className="flex items-center justify-between [&>svg]:cursor-pointer mx-4">
                        {isMobile && (
                            <>
                                <div className="font-bold text-darkGray mt-2">
                                    {lng('personnelSchedule')}
                                </div>
                                <ArrowLeftBlack
                                    stroke="#000"
                                    width={25}
                                    height={24}
                                    onClick={pageHandler}
                                />
                            </>
                        )}
                </div>
                <div
                    className={`p-4 flex  rounded-[10px] items-center ${isMobile ? 'justify-center' : 'bg-[#ebf4ff] justify-between my-5'}`}
                >
                    {!isMobile ? (
                        <div className="md:text-[20px] font-bold text-darkGray mt-2">
                            {lng('personnelSchedule')}
                        </div>
                    ) : null}

                    {/* <MultiDatePicker /> */}
                    <AddButtonPersonnelSchedule
                        selected={selected}
                        setSelected={setSelected}
                        handleOpenPopUp={handleOpenPopUp}
                        handleClosePopUp={handleOpenPopUp}
                        setIsOpenPopUpChange={setIsOpenPopUpChange}
                        btnText={btnText}
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        handleRemoveSelectedOption={handleRemoveSelectedOption}
                    />
                </div>
                {/* TABLE SECTION */}
                <table className="w-full">
                    <thead>
                        <tr className="flex items-center justify-between w-full max-md:px-4">
                            <th className="w-max md:min-w-[205px] text-[14px] md:p-2">
                                <div
                                    className="w-max rounded-lg flex items-center p-2 gap-2 cursor-pointer hover:bg-primary [&:hover>span]:!text-white"
                                    onClick={handleOpenPopUpChange}
                                >
                                    <span className="text-primary font-normal">
                                        {lng('change')}
                                    </span>
                                    <span className="text-darkGray font-medium">
                                        {lng('teamMembers')}
                                    </span>
                                </div>
                            </th>
                            {/* {isMobile && (
                                <th
                                    className={`py-4 flex font-normal rounded-[10px] items-center [&>div>div:nth-child(2)>input]:text-[10px] [&>div>div:nth-child(2)>input]:!w-[100px] ${isMobile ? 'justify-center' : 'bg-[#ebf4ff] justify-between my-5'}`}
                                >
                                    <MultiDatePicker />
                                </th>
                            )} */}
                            {!isMobile &&
                                daysOfWeek.map((day, index) => {
                                    const totalHours = getTotalHoursPerDay(
                                        day,
                                        finalDataState
                                    )
                                    return (
                                        <th
                                            key={index}
                                            className={`text-center w-full font-normal`}
                                        >
                                            <div className="flex flex-col items-center font-normal">
                                                <span className="text-center lg:text-[14px] text-[12px] xl:text-[16px] text-darkGray">
                                                    {day}
                                                </span>
                                                <span className="text-[12px] xl:text-[14px] text-darkGray">
                                                    {dates[index]}
                                                </span>
                                                <span className="text-[12px] text-darkGrayLighter mt-1 mb-2">
                                                    {totalHours} {lng('hour')}
                                                </span>
                                            </div>
                                        </th>
                                    )
                                })}
                        </tr>
                    </thead>
                    <tbody className="flex flex-col w-full md:border text-center border-[#B6B6B6] rounded-xl ">
                        {finalDataState?.map((specialist, index) => (
                            <tr
                                key={specialist._id}
                                className="flex flex-col md:flex-row items-center justify-between w-full max-md:px-4"
                            >
                                <td
                                    className={`min-w-[200px] h-[70px] flex items-center px-4 gap-2 border border-[#B6B6B6] ${isMobile ? 'rounded-[10px] w-full cursor-pointer mt-2' : index == 0 ? 'rounded-tr-[11px]' : index == finalDataState?.length - 1 ? 'rounded-br-[11px]' : ''}`}
                                    onClick={(e) => ShowDaysInMobile(e)}
                                >
                                    <div className="w-full flex justify-between gap-2 items-center relative">
                                        <div className="w-[80%] flex items-center gap-2">
                                            <div className="rounded-full w-10 h-10">
                                                {specialist?.ProfilePicUrl &&
                                                !imageError[specialist._id] ? (
                                                    <img
                                                        className="w-full h-full rounded-full object-cover"
                                                        src={
                                                            specialist?.ProfilePicUrl
                                                        }
                                                        onError={() =>
                                                            setImageError(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [specialist._id]: true,
                                                                })
                                                            )
                                                        }
                                                    />
                                                ) : (
                                                    <div className="flex items-center justify-center relative max-md:bottom-3.5">
                                                        <ImageProfile />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <div className="min-w-[100px] md:min-w-0 text-[12px] text-right truncate">
                                                    <span>
                                                        {specialist.FullName}
                                                    </span>
                                                </div>
                                                <div className="text-[12px] text-darkGrayLighter text-right">
                                                    {getTotalWorkingHours(
                                                        specialist.Settings
                                                            .workingDays
                                                    )}{' '}
                                                    {lng('hour')}
                                                </div>
                                            </div>
                                            {isMobile && (
                                                <>
                                                    <div className="relative !z-50 p-2">
                                                        <EditSVG
                                                            width="24"
                                                            height="24"
                                                            stroke=""
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleEditDropdown(
                                                                    specialist._id
                                                                )
                                                            }}
                                                            className="cursor-pointer z-50"
                                                        />
                                                    </div>

                                                    {openEditDropdownId ===
                                                        specialist._id && (
                                                        <div
                                                            ref={(el) =>
                                                                (editDropdownRef.current[
                                                                    specialist._id
                                                                ] = el)
                                                            }
                                                            className="w-[150px] bg-white flex flex-col justify-center rounded-2xl absolute z-[59] right-24 top-10 p-1.5 space-y-2 text-right shadow-lg border border-[#B6B6B6]"
                                                        >
                                                            <div
                                                                onClick={() =>
                                                                    handleEditPersonnel(
                                                                        specialist
                                                                    )
                                                                }
                                                                className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                            >
                                                                <EditFrameSVG
                                                                    className="[&>*]:stroke-[#17AD44]"
                                                                    width="18"
                                                                    height="18"
                                                                />
                                                                {lng(
                                                                    'profileEdit'
                                                                )}
                                                            </div>
                                                            <div
                                                                onClick={() =>
                                                                    handleDeleteShift(
                                                                        specialist._id
                                                                    )
                                                                }
                                                                className="flex items-center gap-1 whitespace-nowrap text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                            >
                                                                <DeleteSVG3
                                                                    width="18"
                                                                    height="18"
                                                                />
                                                                {lng(
                                                                    'deleteShiftSchedule'
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                        {!isMobile && (
                                            <>
                                                <div className="relative !z-50">
                                                    <EditSVG
                                                        width="24"
                                                        height="24"
                                                        stroke=""
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            handleEditDropdown(
                                                                specialist._id
                                                            )
                                                        }}
                                                        className="cursor-pointer"
                                                    />
                                                </div>
                                                {openEditDropdownId ===
                                                    specialist._id && (
                                                    <div
                                                        ref={(el) =>
                                                            (editDropdownRef.current[
                                                                specialist._id
                                                            ] = el)
                                                        }
                                                        className="w-[150px] bg-white flex flex-col justify-center rounded-2xl absolute z-[69] -left-16 top-10 p-1.5 space-y-2 text-right shadow-lg border border-[#B6B6B6]"
                                                    >
                                                        <div
                                                            onClick={() =>
                                                                handleEditPersonnel(
                                                                    specialist
                                                                )
                                                            }
                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                        >
                                                            <EditFrameSVG
                                                                className="[&>*]:stroke-[#17AD44]"
                                                                width="18"
                                                                height="18"
                                                            />
                                                            {lng('profileEdit')}
                                                        </div>
                                                        <div
                                                            onClick={() =>
                                                                handleDeleteShift(
                                                                    specialist._id
                                                                )
                                                            }
                                                            className="flex items-center gap-1 whitespace-nowrap text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                        >
                                                            <DeleteSVG3
                                                                width="18"
                                                                height="18"
                                                            />
                                                            {lng(
                                                                'deleteShiftSchedule'
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                        {isMobile && (
                                            <ArrowBottomSVG
                                                width="15"
                                                height="15"
                                                className="[&>*]:fill-[#292D32] rotate-0"
                                            />
                                        )}
                                    </div>
                                </td>
                                {isMobile ? (
                                    <td className="w-full">
                                        {daysOfWeek.map((day, i) => {
                                            const workingDay =
                                                specialist.Settings?.workingDays?.find(
                                                    (workDay) =>
                                                        workDay.weekdayName ===
                                                        day
                                                )
                                            const downtime =
                                                specialist.Leaves?.find(
                                                    (leave) => {
                                                        const leaveDate =
                                                            moment(
                                                                leave.leaveTime
                                                            ).format('jD jMMMM')
                                                        return (
                                                            leaveDate ===
                                                            dates[i]
                                                        )
                                                    }
                                                )
                                            return (
                                                <div
                                                    key={day}
                                                    className={`flex justify-between items-center relative border min-h-[64px] w-full border-[#B6B6B6] p-2 px-5 mt-2 rounded-[10px]`}
                                                >
                                                    {day}
                                                    <div className="flex flex-col gap-1">
                                                        {workingDay && (
                                                            <>
                                                                <div
                                                                    className={`flex items-center justify-center truncate overflow-hidden text-[11px] py-1 px-4 rounded-[15px] text-primary bg-[#EBF4FF] `}
                                                                >
                                                                    {
                                                                        workingDay.startTime
                                                                    }{' '}
                                                                    <span className="max-lg:hidden max-md:inline">
                                                                        -{' '}
                                                                    </span>
                                                                    {
                                                                        workingDay.endTime
                                                                    }
                                                                </div>
                                                                {!downtime && (
                                                                    <>
                                                                        <div
                                                                            className="flex items-center justify-center cursor-pointer -mt-3 -mb-5 w-max mx-auto"
                                                                            onClick={(
                                                                                e
                                                                            ) =>
                                                                                handlePopUpAdd(
                                                                                    e
                                                                                )
                                                                            }
                                                                        >
                                                                            <AddScheduleSVG
                                                                                className="[&>*]:fill-primary"
                                                                                width="26"
                                                                            />
                                                                        </div>
                                                                        <div className="w-[150px] 2xl:w-[185px] flex flex-col justify-center 2xl:left-0 h-[85px] bg-white hidden rounded-2xl absolute z-[70] left-3 top-16 p-1.5 space-y-2 text-right">
                                                                            <div
                                                                                onClick={() =>
                                                                                    handleAddShiftSchedule(
                                                                                        specialist,
                                                                                        specialist.FullName,
                                                                                        day,
                                                                                        dates[
                                                                                            i
                                                                                        ]
                                                                                    )
                                                                                }
                                                                                className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                            >
                                                                                <EditFrameSVG
                                                                                    width="14"
                                                                                    height="14"
                                                                                    className="[&>*]:stroke-[#2D264B]"
                                                                                />
                                                                                {lng(
                                                                                    'editShiftSchedule'
                                                                                )}
                                                                            </div>
                                                                            <div
                                                                                onClick={() => {
                                                                                    handleAddDowntime()
                                                                                    setSelectedSpecialist(
                                                                                        {
                                                                                            specialist,
                                                                                            name: specialist.FullName,
                                                                                            date: dates[
                                                                                                i
                                                                                            ],
                                                                                        }
                                                                                    )
                                                                                }}
                                                                                className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                            >
                                                                                <Calendar3SVG />
                                                                                {lng(
                                                                                    'downtime'
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </>
                                                        )}
                                                        {downtime && (
                                                            <>
                                                                <div
                                                                    className={`flex items-center justify-center truncate overflow-hidden text-[11px] py-1 px-4 rounded-[15px] text-red bg-[#ff000028] `}
                                                                >
                                                                    {
                                                                        downtime.startTime
                                                                    }{' '}
                                                                    <span className="max-lg:hidden max-md:inline">
                                                                        -{' '}
                                                                    </span>
                                                                    {
                                                                        downtime.endTime
                                                                    }
                                                                </div>
                                                                {!workingDay && (
                                                                    <>
                                                                        <div
                                                                            className="flex items-center justify-center cursor-pointer -mt-3 -mb-5 w-max mx-auto"
                                                                            onClick={(
                                                                                e
                                                                            ) =>
                                                                                handlePopUpAdd(
                                                                                    e
                                                                                )
                                                                            }
                                                                        >
                                                                            <AddScheduleSVG
                                                                                className="[&>*]:fill-primary"
                                                                                width="26"
                                                                            />
                                                                        </div>
                                                                        <div className="w-[150px] 2xl:w-[185px] flex flex-col justify-center 2xl:left-0 h-[85px] bg-white hidden rounded-2xl absolute z-[70] left-3 top-16 p-1.5 space-y-2 text-right">
                                                                            <div
                                                                                onClick={() =>
                                                                                    handleAddShiftSchedule(
                                                                                        specialist,
                                                                                        specialist.FullName,
                                                                                        day,
                                                                                        dates[
                                                                                            i
                                                                                        ]
                                                                                    )
                                                                                }
                                                                                className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                            >
                                                                                <AddSquare2SVG />
                                                                                {lng(
                                                                                    'addShiftSchedule'
                                                                                )}
                                                                            </div>
                                                                            <div
                                                                                onClick={() => {
                                                                                    handleAddDowntime()
                                                                                    setSelectedSpecialist(
                                                                                        {
                                                                                            specialist,
                                                                                            name: specialist.FullName,
                                                                                            date: dates[
                                                                                                i
                                                                                            ],
                                                                                        }
                                                                                    )
                                                                                }}
                                                                                className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                            >
                                                                                <Calendar3SVG />
                                                                                {lng(
                                                                                    'downtime'
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </>
                                                        )}
                                                        {!workingDay &&
                                                            !downtime && (
                                                                <>
                                                                    <div
                                                                        className="flex items-center justify-center cursor-pointer"
                                                                        onClick={(
                                                                            e
                                                                        ) =>
                                                                            handlePopUpAdd(
                                                                                e
                                                                            )
                                                                        }
                                                                    >
                                                                        <AddScheduleSVG className="[&>*]:fill-primary" />
                                                                    </div>
                                                                    <div className="w-[150px] 2xl:w-[185px] 2xl:left-0 h-[85px] bg-white flex flex-col justify-center hidden rounded-2xl absolute z-[70] md:-left-3 left-0 top-14 p-1.5 space-y-2 text-right">
                                                                        <div
                                                                            onClick={() =>
                                                                                handleAddShiftSchedule(
                                                                                    specialist,
                                                                                    specialist.FullName,
                                                                                    day,
                                                                                    dates[
                                                                                        i
                                                                                    ]
                                                                                )
                                                                            }
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer text-center md:text-right"
                                                                        >
                                                                            <AddSquare2SVG />
                                                                            {lng(
                                                                                'addShiftSchedule'
                                                                            )}
                                                                        </div>
                                                                        <div
                                                                            onClick={() => {
                                                                                handleAddDowntime()
                                                                                setSelectedSpecialist(
                                                                                    {
                                                                                        specialist,
                                                                                        name: specialist.FullName,
                                                                                        date: dates[
                                                                                            i
                                                                                        ],
                                                                                    }
                                                                                )
                                                                            }}
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer text-center md:text-right"
                                                                        >
                                                                            <Calendar3SVG />
                                                                            {lng(
                                                                                'downtime'
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </td>
                                ) : (
                                    daysOfWeek.map((day, i) => {
                                        const workingDay =
                                            specialist?.Settings?.workingDays?.find(
                                                (workDay) =>
                                                    workDay.weekdayName === day
                                            )
                                        const downtime =
                                            specialist?.Leaves?.find(
                                                (leave) => {
                                                    const leaveDate = moment(
                                                        leave?.leaveTime
                                                    ).format('jD jMMMM')
                                                    return (
                                                        leaveDate === dates[i]
                                                    )
                                                }
                                            )
                                        return (
                                            <td
                                                key={day}
                                                className={`flex justify-center items-center relative border h-[70px] w-full border-[#B6B6B6] p-1 xl:p-2 ${i == 6 && index == 0 ? 'rounded-tl-[11px]' : i == daysOfWeek.length - 1 && index == finalDataState?.length - 1 ? 'rounded-bl-[11px]' : ''}`}
                                            >
                                                <div className="flex flex-col gap-1">
                                                    {workingDay && (
                                                        <>
                                                            <div className="flex 2xl:gap-[2px] flex-col lg:flex-row items-center justify-center truncate overflow-hidden text-[8px] lg:text-[10px] 2xl:text-[14px] xl:text-[11px] px-2 xl:px-4 py-1 rounded-[15px] text-primary bg-[#EBF4FF]">
                                                                <span className="mr-1">
                                                                    {
                                                                        workingDay.startTime
                                                                    }
                                                                </span>{' '}
                                                                <span className="max-lg:hidden max-md:inline">
                                                                    -{' '}
                                                                </span>
                                                                <span>
                                                                    {
                                                                        workingDay.endTime
                                                                    }
                                                                </span>
                                                            </div>
                                                            {!downtime && (
                                                                <>
                                                                    <div
                                                                        className="flex items-center justify-center cursor-pointer -mt-3 -mb-5 w-max mx-auto"
                                                                        onClick={(
                                                                            e
                                                                        ) =>
                                                                            handlePopUpAdd(
                                                                                e
                                                                            )
                                                                        }
                                                                    >
                                                                        <AddScheduleSVG
                                                                            className="[&>*]:fill-primary"
                                                                            width="26"
                                                                        />
                                                                    </div>
                                                                    <div className="w-[150px] 2xl:w-[185px] flex flex-col justify-center 2xl:left-0 h-[85px] bg-white hidden rounded-2xl absolute z-[70] -left-3 top-16 p-1.5 space-y-2 text-right">
                                                                        <div
                                                                            onClick={() =>
                                                                                handleAddShiftSchedule(
                                                                                    specialist,
                                                                                    specialist.FullName,
                                                                                    day,
                                                                                    dates[
                                                                                        i
                                                                                    ]
                                                                                )
                                                                            }
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                        >
                                                                            <EditFrameSVG
                                                                                width="14"
                                                                                height="14"
                                                                                className="[&>*]:stroke-[#2D264B]"
                                                                            />
                                                                            {lng(
                                                                                'editShiftSchedule'
                                                                            )}
                                                                        </div>
                                                                        <div
                                                                            onClick={() => {
                                                                                handleAddDowntime()
                                                                                setSelectedSpecialist(
                                                                                    {
                                                                                        specialist,
                                                                                        name: specialist.FullName,
                                                                                        date: dates[
                                                                                            i
                                                                                        ],
                                                                                    }
                                                                                )
                                                                            }}
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                        >
                                                                            <Calendar3SVG />
                                                                            {lng(
                                                                                'downtime'
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </>
                                                    )}
                                                    {downtime && (
                                                        <>
                                                            <div className="flex 2xl:gap-[2px] flex-col lg:flex-row items-center justify-center truncate overflow-hidden text-[8px] lg:text-[10px] 2xl:text-[14px] xl:text-[11px] px-2 xl:px-4 py-1 rounded-[15px] text-red bg-[#ff000028]">
                                                                <span className="mr-1">
                                                                    {
                                                                        downtime?.startTime
                                                                    }
                                                                </span>{' '}
                                                                <span className="max-lg:hidden max-md:inline">
                                                                    -{' '}
                                                                </span>
                                                                <span>
                                                                    {
                                                                        downtime?.endTime
                                                                    }
                                                                </span>
                                                            </div>
                                                            {!workingDay && (
                                                                <>
                                                                    <div
                                                                        className="flex items-center justify-center cursor-pointer -mt-3 -mb-5 w-max mx-auto"
                                                                        onClick={(
                                                                            e
                                                                        ) =>
                                                                            handlePopUpAdd(
                                                                                e
                                                                            )
                                                                        }
                                                                    >
                                                                        <AddScheduleSVG
                                                                            className="[&>*]:fill-primary"
                                                                            width="26"
                                                                        />
                                                                    </div>
                                                                    <div className="w-[150px] 2xl:w-[185px] flex flex-col justify-center 2xl:left-0 h-[85px] bg-white hidden rounded-2xl absolute z-[70] -left-3 top-16 p-1.5 space-y-2 text-right">
                                                                        <div
                                                                            onClick={() =>
                                                                                handleAddShiftSchedule(
                                                                                    specialist,
                                                                                    specialist.FullName,
                                                                                    day,
                                                                                    dates[
                                                                                        i
                                                                                    ]
                                                                                )
                                                                            }
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                        >
                                                                            <AddSquare2SVG />
                                                                            {lng(
                                                                                'addShiftSchedule'
                                                                            )}
                                                                        </div>
                                                                        <div
                                                                            onClick={() => {
                                                                                handleAddDowntime()
                                                                                setSelectedSpecialist(
                                                                                    {
                                                                                        specialist,
                                                                                        name: specialist.FullName,
                                                                                        date: dates[
                                                                                            i
                                                                                        ],
                                                                                    }
                                                                                )
                                                                            }}
                                                                            className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                        >
                                                                            <Calendar3SVG />
                                                                            {lng(
                                                                                'downtime'
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </>
                                                    )}
                                                    {!workingDay &&
                                                        !downtime && (
                                                            <>
                                                                <div
                                                                    className="flex items-center justify-center cursor-pointer -my-5"
                                                                    onClick={(
                                                                        e
                                                                    ) =>
                                                                        handlePopUpAdd(
                                                                            e
                                                                        )
                                                                    }
                                                                >
                                                                    <AddScheduleSVG className="[&>*]:fill-primary" />
                                                                </div>
                                                                <div className="w-[150px] 2xl:w-[185px] flex flex-col justify-center 2xl:left-0 h-[85px] bg-white hidden rounded-2xl absolute z-[70] -left-3 top-14 p-1.5 space-y-2 text-right">
                                                                    <div
                                                                        onClick={() =>
                                                                            handleAddShiftSchedule(
                                                                                specialist,
                                                                                specialist.FullName,
                                                                                day,
                                                                                dates[
                                                                                    i
                                                                                ]
                                                                            )
                                                                        }
                                                                        className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                    >
                                                                        <AddSquare2SVG />
                                                                        {lng(
                                                                            'addShiftSchedule'
                                                                        )}
                                                                    </div>
                                                                    <div
                                                                        onClick={() => {
                                                                            handleAddDowntime()
                                                                            setSelectedSpecialist(
                                                                                {
                                                                                    specialist,
                                                                                    name: specialist.FullName,
                                                                                    date: dates[
                                                                                        i
                                                                                    ],
                                                                                }
                                                                            )
                                                                        }}
                                                                        className="flex items-center gap-1 text-[#4E4E4E] text-[14px] hover:bg-[#ebf4ff] rounded-[10px] px-2 py-1 cursor-pointer"
                                                                    >
                                                                        <Calendar3SVG />
                                                                        {lng(
                                                                            'downtime'
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </>
                                                        )}
                                                </div>
                                            </td>
                                        )
                                    })
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isOpenPopUpChange ? (
                <PopUpChange handleOpenPopUpChange={handleOpenPopUpChange} />
            ) : null}
            {addShiftSchedule ? (
                <PopUpAddShiftSchedule
                    handleOpenPopUpChange={handleAddShiftSchedule}
                    specialist={selectedSpecialist?.specialist}
                    day={selectedSpecialist?.day}
                    date={selectedSpecialist?.date}
                    setIsAdded={setIsAdded}
                    setIsOpenPopUpAdd={setIsOpenPopUpAdd}
                />
            ) : null}
            {addDowntime ? (
                <PopUpAddVacationTime
                    handleClosePopUp={handleAddDowntime}
                    className="!z-[71]"
                >
                    <PopUpAddVacationTimeChild
                        handleClosePopUp={handleAddDowntime}
                        specialist={selectedSpecialist?.specialist}
                        isPersonnel={selectedSpecialist?.name}
                        date={selectedSpecialist?.date}
                        handlePopUpAdd={handlePopUpAdd}
                    />
                </PopUpAddVacationTime>
            ) : null}
            {isEditPersonnelPopUp ? (
                <FullScreenPopUp>
                    <PopUpNewMembershipWrapper
                        selectedPerssonel={selectedSpecialist}
                        title={lng('profileEdit')}
                        isEditPersonnel
                        handleOpenPopUp={handleEditPersonnelPopUp}
                        handleClosePopUp={handleEditPersonnelPopUp}
                    />
                </FullScreenPopUp>
            ) : null}
        </>
    )
}

export default PersonnelSchedule
