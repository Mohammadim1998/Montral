import { useContext, useEffect, useRef, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import ClipboardSVG from '../../../../../../images/dashboardImages/ClipboardSVG'
import './AdvanceSettings.css'
import Required from '@src/FrontHelpers/components/Public/common/Required'

const AdvanceSettings = ({ profileFormChangeHandler, selectedPerssonel }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [SelectedDays, setSelectedDays] = useState(
        selectedPerssonel?.Settings?.workingDays || []
    )
    const [AccessLevel, setAccessLevel] = useState('limitAccess')
    const [Commission, setCommission] = useState(
        selectedPerssonel?.Settings?.commission || ''
    )
    const daysRefs = useRef([])

    const days = [
        'شنبه',
        'یکشنبه',
        'دوشنبه',
        'سه‌شنبه',
        'چهارشنبه',
        'پنجشنبه',
        'جمعه',
    ]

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

    const handleDays = (e, day) => {
        if (isMobile) {
            if (e.currentTarget.lastChild.className.includes('selectedDay')) {
                setSelectedDays(
                    SelectedDays.filter((el) => el.weekdayName !== day)
                )
                e.currentTarget.lastChild.classList.remove('selectedDay')
                e.currentTarget.nextElementSibling.classList.add('hidden')
            } else {
                setSelectedDays([
                    ...SelectedDays,
                    { weekdayName: day, startTime: '00:00', endTime: '23:55' },
                ])
                e.currentTarget.lastChild.classList.add('selectedDay')
                e.currentTarget.nextElementSibling.classList.remove('hidden')
            }
        } else {
            if (e.currentTarget.parentNode.className.includes('bg-[#F8F8F8]')) {
                setSelectedDays([
                    ...SelectedDays,
                    { weekdayName: day, startTime: '00:00', endTime: '23:55' },
                ])
                e.currentTarget.parentNode.classList.replace(
                    'bg-[#F8F8F8]',
                    'bg-primary'
                )
                e.currentTarget.parentNode.classList.replace(
                    'text-[#292D32]',
                    'text-white'
                )
            } else {
                let filtered = SelectedDays.filter(
                    (el) => el.weekdayName !== day
                )
                setSelectedDays(filtered)
                e.currentTarget.parentNode.classList.replace(
                    'bg-primary',
                    'bg-[#F8F8F8]'
                )
                e.currentTarget.parentNode.classList.replace(
                    'text-white',
                    'text-[#292D32]'
                )
            }
        }
    }

    const handleStartTime = (e, selDay) => {
        SelectedDays.find((day, index) => {
            if (day.weekdayName == selDay) {
                day.startTime = e.target.value
                changeSettingDataHandler()
            }
        })
    }
    const handleEndTime = (e, selDay) => {
        SelectedDays.find((day, index) => {
            if (day.weekdayName == selDay) {
                day.endTime = e.target.value
                changeSettingDataHandler()
            }
        })
    }

    const changeSettingDataHandler = () => {
        const obj = {
            workingDays: SelectedDays,
            commission: Commission,
            accessLevel: AccessLevel,
        }

        profileFormChangeHandler({ target: { name: 'Settings', value: obj } })
    }

    useEffect(() => {
        changeSettingDataHandler()
    }, [SelectedDays, AccessLevel, Commission])

    useEffect(() => {
        SelectedDays.map((sel) => {
            daysRefs.current.map((day, index) => {
                if (
                    sel.weekdayName === day.firstChild.firstChild.innerHTML &&
                    !isMobile
                ) {
                    day.classList.replace('bg-[#F8F8F8]', 'bg-primary')
                    day.classList.replace('text-[#292D32]', 'text-white')
                } else if (
                    sel.weekdayName === day.firstChild.firstChild.innerHTML &&
                    isMobile
                ) {
                    day.classList.replace('bg-primary', 'bg-[#F8F8F8]')
                    day.classList.replace('text-white', 'text-[#292D32]')
                    day.firstChild.lastChild.classList.add('selectedDay')
                    day.firstChild.nextElementSibling.classList.remove('hidden')
                }
            })
        })
    }, [daysRefs, isMobile])

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="advancedSettings"
            >
                <div>{lng('advancedSettings')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex flex-col ">
                    <h2 className="text-[18px] md:text-[20px]">
                        {lng('advancedSettings')}
                    </h2>
                    <h4 className="text-[#575757] mt-3">
                        {lng(
                            'settingTheAccessLevelForThisTeamMemberAndCommissionToTheWorkspace'
                        )}
                    </h4>
                    <div className="flex flex-col md:flex-row items-start [&>div]:w-full md:[&>div]:w-1/2 gap-4 my-5">
                        <div className="flex flex-col border border-[#BBB] rounded-xl py-4 px-6 gap-5 pb-8 my-5 md:my-0">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[#292929]">
                                    {lng('AccessLevel')}
                                    <Required />
                                </h4>
                                <div className="flex items-center gap-3 text-[#292929]">
                                    <input
                                        type="radio"
                                        name="access"
                                        id="full"
                                        className="hidden"
                                        defaultChecked={
                                            selectedPerssonel?.Settings
                                                ?.accessLevel === 'fullAccess'
                                        }
                                        onChange={() => {
                                            setAccessLevel('fullAccess')
                                            changeSettingDataHandler()
                                        }}
                                    />
                                    <label
                                        htmlFor="full"
                                        className="cursor-pointer flex items-center gap-2"
                                    >
                                        {lng('full')}
                                        <span className="w-6 h-6 border border-[#BBB] rounded-md"></span>
                                    </label>
                                    <input
                                        type="radio"
                                        name="access"
                                        id="limited"
                                        className="hidden"
                                        defaultChecked={
                                            selectedPerssonel?.Settings
                                                ?.accessLevel === 'limitAccess'
                                        }
                                        onChange={() => {
                                            setAccessLevel('limitAccess')
                                            changeSettingDataHandler()
                                        }}
                                    />
                                    <label
                                        htmlFor="limited"
                                        className="cursor-pointer flex items-center gap-2"
                                    >
                                        {lng('limited')}
                                        <span className="w-6 h-6 border border-[#BBB] rounded-md"></span>
                                    </label>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div>
                                    <ClipboardSVG />
                                </div>
                                <h4 className="text-[#575757]">
                                    {lng(
                                        'selectTheAccessLevelForThisTeamMemberToTheWorkspace'
                                    )}
                                </h4>
                            </div>
                        </div>
                        <div className="flex flex-col justify-between gap-3 h-full">
                            <h3 className="text-[18px] text-[#292D32]">
                                {lng('commissions')} <Required />
                            </h3>
                            <h4 className="text-[14px] text-[#575757]">
                                {lng('defineCommissionOfTeamMembers')}
                            </h4>
                            <div className="relative mt-[6px]">
                                <h4 className="text-primary text-[14px] md:text-[16px] absolute top-2 right-3">
                                    {lng('percent')}
                                </h4>
                                <h4 className="text-[#575757] absolute top-2 left-3">
                                    %
                                </h4>
                                <input
                                    type="number"
                                    className={`border-[#E2E2E2] border bg-mainWhite w-full mx-auto h-[40px] px-3 pl-7 text-graySlate placeholder:text-[#808080] text-left rounded-lg ${isMobile ? 'text-[12px]' : '  bg-mainWhite'}`}
                                    name="commission"
                                    placeholder="10"
                                    onChange={(e) => {
                                        if (e.target.value === '') {
                                            setCommission('')
                                        } else {
                                            setCommission(
                                                Math.floor(e.target.value)
                                            )
                                        }
                                        changeSettingDataHandler()
                                    }}
                                    value={Commission}
                                />
                            </div>
                        </div>
                    </div>
                    <h2 className="text-[18px] md:text-[20px]">
                        {lng('WorkTime')} <Required />
                    </h2>
                    <h4 className="text-[#575757] mt-3 text-[18px]">
                        {lng('selectYourDaysAndTimePerDay')}
                    </h4>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-6 md:border-b border-[#DFDFDF] pb-10">
                        {days.map((day, index) => (
                            <div
                                className="w-full md:w-[110px] md:h-10 text-[14px] lg:text-[16px] select-none flex flex-col rounded-lg bg-[#F8F8F8] text-[#292D32]"
                                key={index}
                                ref={(el) => (daysRefs.current[index] = el)}
                            >
                                <div
                                    className="flex items-center justify-between md:justify-center w-full px-5 md:px-0 py-2 rounded-lg cursor-pointer"
                                    onClick={(e) => handleDays(e, day)}
                                >
                                    <span>{day}</span>
                                    <span className="w-6 h-6 border border-[#BBB] rounded-md md:hidden"></span>
                                </div>
                                <div
                                    className={`hidden px-5 py-2 ${isMobile ? '' : '!hidden'}`}
                                >
                                    <div
                                        className="w-full flex flex-col md:flex-row items-center justify-between gap-3"
                                        key={index}
                                    >
                                        <div className="hidden md:flex w-[150px] h-12 justify-center items-center text-[18px] text-[#575757] bg-[#FEFEFE] rounded-lg border-2 border-[#E2E2E2]">
                                            {day}
                                        </div>

                                        <div className="relative w-full md:w-[44%]">
                                            <h4 className="text-primary text-[14px] md:text-[16px] absolute top-3 right-3">
                                                {lng('from')}
                                            </h4>
                                            <select
                                                className={`border-[#E2E2E2] bg-mainWhite text-left w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                                name="startTime"
                                                id="startTime"
                                                defaultValue={
                                                    SelectedDays[index]
                                                        ?.startTime
                                                        ? SelectedDays[index]
                                                              ?.startTime
                                                        : '00:00'
                                                }
                                                onChange={(e) =>
                                                    handleStartTime(e, day)
                                                }
                                            >
                                                {times?.map((time, index) => (
                                                    <option
                                                        key={index}
                                                        value={time}
                                                    >
                                                        {time}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="relative w-full md:w-[44%]">
                                            <h4 className="text-primary text-[14px] md:text-[16px] absolute top-3 right-3">
                                                {lng('to')}
                                            </h4>
                                            <select
                                                className={`border-[#E2E2E2] bg-mainWhite text-left w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                                name="endTime"
                                                id="endTime"
                                                defaultValue={
                                                    SelectedDays[index]?.endTime
                                                        ? SelectedDays[index]
                                                              ?.endTime
                                                        : '23:55'
                                                }
                                                onChange={(e) =>
                                                    handleEndTime(e, day)
                                                }
                                            >
                                                {times?.map((time, index) => (
                                                    <option
                                                        key={index}
                                                        value={time}
                                                    >
                                                        {time}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="hidden md:block">
                        {SelectedDays?.map((SelectedDay, index) => (
                            <div
                                className="w-full flex items-center justify-between gap-3 mt-8"
                                key={index}
                            >
                                <div className="w-[150px] h-12 flex justify-center items-center text-[18px] text-[#575757] bg-[#FEFEFE] rounded-lg border-2 border-[#E2E2E2]">
                                    {SelectedDay.weekdayName}
                                </div>

                                <div className="relative w-[44%]">
                                    <h4 className="text-primary text-[14px] md:text-[16px] absolute top-3 right-3">
                                        {lng('from')}
                                    </h4>
                                    <select
                                        className={`border-[#E2E2E2] bg-mainWhite text-left w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                        name="startTime"
                                        id="startTime"
                                        value={SelectedDay.startTime || '00:00'}
                                        defaultValue={
                                            SelectedDay.startTime || '00:00'
                                        }
                                        onChange={(e) =>
                                            handleStartTime(
                                                e,
                                                SelectedDay.weekdayName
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
                                <div className="relative w-[44%]">
                                    <h4 className="text-primary text-[14px] md:text-[16px] absolute top-3 right-3">
                                        {lng('to')}
                                    </h4>
                                    <select
                                        className={`border-[#E2E2E2] bg-mainWhite text-left w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                        name="endTime"
                                        id="endTime"
                                        value={SelectedDay.endTime || '23:55'}
                                        defaultValue={
                                            SelectedDay.endTime || '23:55'
                                        }
                                        onChange={(e) =>
                                            handleEndTime(
                                                e,
                                                SelectedDay.weekdayName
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
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdvanceSettings
