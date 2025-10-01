import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../../images/dashboardImages/ArrowTopSVG'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

const SettingsPersonnel = ({
    setAccessLevelData,
    setCalenderReserve,
    CalenderReserve,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const TheAccessLevelData = [
        { id: 'noAccess', title: lng('noAccess') },
        { id: 'foundation', title: lng('foundation') },
        { id: 'low', title: lng('low') },
        { id: 'medium', title: lng('medium') },
        { id: 'much', title: lng('much') },
    ]
    const [isOpenAccessLevel, setIsOpenAccessLevel] = useState(false)
    const handleIsOpenAccessLevel = () => {
        setIsOpenAccessLevel((prev) => !prev)
    }

    const [selectedAccessLevelItem, setSelectedAccessLevelItem] =
        useState('بدون دسترسی')

    const handleSelectedAccessLevelItem = (title) => {
        setSelectedAccessLevelItem(title)
        setAccessLevelData(title)
    }
    return (
        <div className="">
            <div className="w-full h-[200px] p-5 text-darkGray mb-8 bg-mainWhite rounded-[10px] border-[2px] border-darkGrayLess">
                <p className="font-semibold text-[18px] mb-2">
                    {lng('settings')}
                </p>
                <p>
                    {lng(
                        'chooseWhetherThisTeamMemberIsBookableOnTheCalendarAndWhetherCustomersCanBookThemOnline'
                    )}
                </p>
                <div className="my-8">
                    <div className="flex items-center gap-2 text-[14px] font-semibold">
                        <input
                            type="checkbox"
                            value={CalenderReserve}
                            onChange={(e) =>
                                setCalenderReserve(e.target.checked)
                            }
                        />
                        <p>{lng('calendarReservationPermission')}</p>
                    </div>
                    <p className="text-grayLightless text-[11px] my-2">
                        {lng(
                            'allowThisTeamMemberToReceiveTheBookingOnTheCalendar'
                        )}
                    </p>
                </div>
            </div>
            <div className={`w-full h-[200px]  p-5 text-darkGray bg-mainWhite rounded-[10px] border-[2px] border-darkGrayLess`}>
                <p className="font-semibold text-[18px] mb-2">
                    {lng('PersonnelAccessLevel')}
                </p>
                <p>
                    {lng('selectTheAccessLevelForThisTeamMemberToTheWorkspace')}
                </p>
                <div
                    onClick={handleIsOpenAccessLevel}
                    className={`relative flex ${isMobile ? "w-full" : "w-[500px]"} h-[38px] my-5 border-[1px] border-darkGray rounded-[5px]`}
                >
                    <div className={`flex ${isMobile ? "w-full" : "w-[500px]"} h-[38px] justify-between items-center px-5`}>
                        <span>{selectedAccessLevelItem}</span>
                        {isOpenAccessLevel ? (
                            <ArrowTopSVG width="17" height="17" />
                        ) : (
                            <ArrowBottomSVG width="17" height="17" />
                        )}
                    </div>
                    {isOpenAccessLevel && (
                        <ul className={`absolute top-[38px] ${isMobile ? "w-full" : "w-[500px]"} bg-mainWhite shadow-neumorphism`}>
                            {TheAccessLevelData.map((item) => (
                                <li
                                    key={item.id}
                                    onClick={() =>
                                        handleSelectedAccessLevelItem(
                                            item?.title
                                        )
                                    }
                                    className="w-full h-[35px] flex items-center hover:bg-primaryLess cursor-pointer px-5"
                                >
                                    {item.title}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <p className="text-grayLightless text-[11px] my-2">
                    {lng('thisTeamMembersAccessLevelToTheWorkspace')}
                </p>
            </div>
        </div>
    )
}

export default SettingsPersonnel
