import { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import DeleteSVG3 from '@src/FrontHelpers/images/dashboardImages/DeleteSVG3'
import AddScheduleSVG from '@src/FrontHelpers/images/dashboardImages/AddScheduleSVG'
import { editSpecialListMember } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const PopUpAddShiftSchedule = ({
    handleOpenPopUpChange,
    specialist,
    day,
    date,
    setIsAdded,
    setIsOpenPopUpAdd
}) => {
    const { isMobile, salonID } = useContext(BusinessDashboard)
    const [startTime, setStartTime] = useState('00:00')
    const [endTime, setEndTime] = useState('00:00')
    const [updatedSettings, setUpdatedSettings] = useState(
        specialist?.Settings || {}
    )

    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()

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

    const sendEditFormData = () => {
        if (!startTime || !endTime) return toast.error(lng('selectTimes'))

        const newWorkingDays = [...updatedSettings.workingDays]
        const existingDayIndex = newWorkingDays.findIndex(
            (wd) => wd.weekdayName === day
        )

        const newDay = {
            weekdayName: day,
            startTime,
            endTime,
        } 

        if (existingDayIndex !== -1) {
            newWorkingDays[existingDayIndex] = newDay 
        } else {
            newWorkingDays.push(newDay) 
        }

        const newSettings = { ...updatedSettings, workingDays: newWorkingDays }
        setUpdatedSettings(newSettings)

        const Data = {
            body: { Settings: newSettings },
            salonID,
            specialistID: specialist?._id,
        }

        try {
            dispatch(editSpecialListMember(Data))
            toast.success(lng('theOperationWasSuccessful'))
        } catch (error) {
            console.log({ error })
            toast.error(lng('error'))
        } finally {
            handleOpenPopUpChange()
            setIsAdded(true)
            setIsOpenPopUpAdd(false)
        }
    }

    return (
        <div className="fixed z-[72] top-[25%] left-4 md:left-[20%] md:w-[50%] w-[93%] bg-mainWhite rounded-[20px]">
            <div className="relative flex items-center justify-between p-5 mt-2">
                <span className="text-[16px] lg:text-[20px] text-darkGray flex items-center gap-1.5">
                    <span className="text-primary">{specialist?.name}</span> برای{' '}
                    <span>{day}</span> <span>{date}</span>
                </span>
                <div
                    onClick={handleOpenPopUpChange}
                    className="cursor-pointer scale-150 ml-3 absolute left-4 top-6"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            <div className="w-full h-[1px] bg-lighterGray"></div>
            <div className="flex flex-col my-4 p-5">
                <div className="flex items-center justify-center gap-2 w-full">
                    <div className="relative w-full md:w-1/2">
                        <h3 className="mb-2 text-[13px] text-[#292D32]">
                            {lng('TimeStart')}
                        </h3>
                        <select
                            className={`border-[#E7E7E7] bg-mainWhite text-right w-full mx-auto h-[43px] text-[12px] px-3 text-[#575757] rounded-[10px] border-[1px] ${isMobile ? 'text-[12px]' : 'bg-mainWhite'}`}
                            name="startTime"
                            id="startTime"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                        >
                            {times?.map((time, index) => (
                                <option key={index} value={time}>
                                    {time}
                                </option>
                            ))}
                        </select>
                    </div>
                    <span className="h-[1px] w-3 bg-black self-end mb-5 mx-2"></span>
                    <div className="relative w-full md:w-1/2">
                        <h3 className="mb-2 text-[13px] text-[#292D32]">
                            {lng('TimeEnd')}
                        </h3>
                        <select
                            className={`border-[#E7E7E7] bg-mainWhite text-right w-full mx-auto h-[43px] text-[12px] px-3 text-[#575757] rounded-[10px] border-[1px] ${isMobile ? 'text-[12px]' : 'bg-mainWhite'}`}
                            name="endTime"
                            id="endTime"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                        >
                            {times?.map((time, index) => (
                                <option key={index} value={time}>
                                    {time}
                                </option>
                            ))}
                        </select>
                    </div>
                    <DeleteSVG3 fill="#E12E2E" className="self-end mb-3 mx-2" />
                </div>
                <div className="flex items-center gap-1 text-primary text-[14px] mt-4">
                    <AddScheduleSVG className="[&>*]:fill-primary w-7" />
                    {lng('addShiftSchedule')}
                </div>
                <div className="flex items-center gap-1 mt-3 mr-2 text-[#4E4E4E] text-[10px]">
                    {lng(
                        'youAreOnlyEditingThisDaysShiftToSetUpRegularShiftGoTo'
                    )}
                    <span className="text-primary">
                        {lng('scheduledShifts')}
                    </span>
                    {lng('go')}
                </div>
            </div>
            <div className="flex justify-center gap-4 items-center mt-5 p-5">
                <div
                    className="py-2 w-[100px] text-center text-[14px] border border-[#E7E7E7] rounded-full cursor-pointer"
                    onClick={handleOpenPopUpChange}
                >
                    {lng('determent')}
                </div>
                <div
                    className="py-2 w-[100px] text-center text-[14px] bg-[#004096] text-white rounded-full cursor-pointer"
                    onClick={sendEditFormData}
                >
                    {lng('add')}
                </div>
            </div>
        </div>
    )
}

export default PopUpAddShiftSchedule
