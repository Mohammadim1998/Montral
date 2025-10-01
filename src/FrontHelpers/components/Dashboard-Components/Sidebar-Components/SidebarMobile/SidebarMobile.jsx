import { useContext, useEffect, useState } from 'react'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import MenuSVG from '../../../../images/dashboardImages/MenuSVG'
import CalandarSmall from '../../../../images/dashboardImages/CalandarSmall'
import PersonnelSVG from '../../../../images/dashboardImages/PersonnelSVG'
import ServicesSVG from '../../../../images/dashboardImages/ServicesSVG'
import AddCircleSVG from '../../../../images/dashboardImages/AddCircleSVG'
import TurnPopUp from '../../../Public/TurnPopUp/TurnPopUp'
import BottomPopUp from '../../../Public/BottomPopUp/BottomPopUp'
import Sidebar from '../Sidebar/Sidebar'
import RightSVG from '@src/FrontHelpers/images/clientImages/SVGImages/RightSVG'

const SidebarMobile = ({
    handleOpenBottomPopUp,
    onSelectedItemSideMenu,
    isOpenBottomPopUp,
    handleOpenPopUp,
    isOpenPopUp,
}) => {
    const lng = FrontLang('dashboard')
    const [isAdd, setIsAdd] = useState(false)
    const [membersPopUp, setMembersPopUp] = useState(false)
    const [schedule, setSchedule] = useState(false)
    const menuBarData = [
        {
            id: 'menu',
            imageSrc: <MenuSVG width="25" height="25" stroke="#222E44" />,
        },

        {
            id: 'membersMenu',
            imageSrc: <PersonnelSVG width="25" height="25" stroke="#222E44" />,
        },
        {
            id: 'add',
            imageSrc: <AddCircleSVG width="70" height="70" fill="#004096" />,
        },

        {
            id: 'services',
            imageSrc: <ServicesSVG width="25" height="25" stroke="#222E44" />,
        },
        {
            id: 'calendar',
            imageSrc: <CalandarSmall width="25" height="25" stroke="#222E44" />,
        },
    ]

    const {
        isMobile,
        SidebarMobileZIndex,
        selectedItemSideForRes,
        selectedItemSide,
        setIsOpenPopUpPersonnelMobile,
    } = useContext(BusinessDashboard)

    useEffect(() => {
        if (selectedItemSide == 'membersMenu') setMembersPopUp(true)
        else setMembersPopUp(false)
        if (selectedItemSide == 'schedule') setSchedule(true)
        else setSchedule(false)
    }, [selectedItemSide])

    return (
        <div>
            <ul
                className={`fixed ${SidebarMobileZIndex !== '' ? SidebarMobileZIndex : 'z-40'} ${schedule ? "!z-[70]" : ""} bottom-0 left-0 w-full h-[15%] !bg-mainWhite flex justify-around items-center`}
            >
                {menuBarData.map((item) => (
                    <li
                        onClick={() => {
                            if (item.id == 'add') {
                                setIsAdd(true)
                                handleOpenBottomPopUp()
                            } else {
                                onSelectedItemSideMenu(item.id)
                                setIsAdd(false)
                            }
                            setIsOpenPopUpPersonnelMobile(false)
                        }}
                        className="cursor-pointer"
                        key={item.id}
                    >
                        <div>{item.imageSrc}</div>
                    </li>
                ))}
            </ul>
            {isMobile &&
            isOpenBottomPopUp &&
            isAdd &&
            selectedItemSideForRes !== 'services' ? (
                <BottomPopUp handleOpenBottomPopUp={handleOpenBottomPopUp}>
                    <TurnPopUp
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        handleOpenPopUp={handleOpenPopUp}
                        isOpenPopUp={isOpenPopUp}
                        onSelectedItemSideMenu={onSelectedItemSideMenu}
                    />
                </BottomPopUp>
            ) : (
                ''
            )}
            {isMobile && selectedItemSide === 'menu' && (
                <Sidebar
                    selectedItemSide={selectedItemSide}
                    onSelectedItemSideMenu={onSelectedItemSideMenu}
                />
            )}
            {isMobile && selectedItemSide === 'membersMenu' && membersPopUp && (
                <div className="w-screen h-full z-[30] absolute top-[60px] left-0 bg-white">
                    <div className="h-16 border-b border-b-slateLight flex items-center justify-between px-4">
                        <div
                            className="cursor-pointer"
                            onClick={() => onSelectedItemSideMenu('calendar')}
                        >
                            <RightSVG width="24" height="24" />
                        </div>
                        <div className="text-[20px] font-semibold">
                            {lng('personnel')}
                        </div>
                        <div></div>
                    </div>
                    <div className="flex flex-col items-center gap-4 mt-8 [&>div]:cursor-pointer [&>div]:w-[85%] [&>div]:rounded-[10px] [&>div]:p-4">
                        <div
                            className="bg-[#F5F2FF] border border-[#5D38DE]"
                            onClick={() => {
                                setMembersPopUp(false)
                                onSelectedItemSideMenu('members')
                            }}
                        >
                            <div className="text-[#001633] text-[18px] mb-4">
                                {lng('memberspersonnel')}
                            </div>
                            <div className="text-[#222E4480] text-[14px] pl-3">
                                {lng(
                                    'addOrRemoveTeamMembersAndControlMemberAtivity'
                                )}
                            </div>
                        </div>
                        <div
                            className="border border-darkGrayLess"
                            onClick={() => onSelectedItemSideMenu('schedule')}
                        >
                            <div className="text-[#222E4480] text-[18px] mb-4">
                                {lng('personnelSchedule')}
                            </div>
                            <div className="text-[#222E444D] text-[14px] pl-3">
                                {lng('managingTeamMembersShiftSchedule')}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SidebarMobile
