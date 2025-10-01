'use client'
import { useContext } from 'react'
import './SideMenuWrapper.css'
//SVGS
import ProfileSVG from '../../../../images/dashboardImages/ProfileSVG'
import HomeSVG from '../../../../images/dashboardImages/HomeSVG'
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG'
import ServicesSVG from '../../../../images/dashboardImages/ServicesSVG'
import PersonnelSVG from '../../../../images/dashboardImages/PersonnelSVG'
import CustomersSVG from '../../../../images/dashboardImages/CustomersSVG'
import ReportsSVG from '../../../../images/dashboardImages/ReportsSVG'
import SettingsSVG from '../../../../images/dashboardImages/SettingsSVG'
import LogoutSVG from '../../../../images/dashboardImages/LogoutSVG'
import ArrowLeftBlack from '../../../../images/dashboardImages/ArrowLeftBlack'
import ArrowDropUpSVG from '../../../../images/dashboardImages/ArrowDropUpSVG'
import EllipseSVG from '../../../../images/dashboardImages/EllipseSVG'
import EllipseFillSVG from '../../../../images/dashboardImages/EllipseFillSVG'

//CONTEXT
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const icons = {
    profile: ProfileSVG,
    home: HomeSVG,
    calendar: CalendarSVG,
    services: ServicesSVG,
    personnel: PersonnelSVG,
    customers: CustomersSVG,
    reports: ReportsSVG,
    settings: SettingsSVG,
    logout: LogoutSVG,
}

const SideMenuWrapper = ({ title, ID, onSelectedItemSideMenu }) => {
    const {
        isMobile,
        isDropdownOpen,
        setIsDropdownOpen,
        defaultSubItem,
        setDefaultSubItem,
        setIsOpen,
        setIsOpenPopUpPersonnelMobile,
        selectedItemSide,
    } = useContext(BusinessDashboard)

    const isSelected = selectedItemSide === ID
    const lng = FrontLang('dashboard')

    const getSVGColor = (isMobile) =>
        isSelected
            ? isMobile
                ? '#fff'
                : '#fff'
            : isMobile
              ? '#222E44'
              : '#fff'

    const renderIcon = () => {
        const IconComponent = icons[ID]
        return (
            IconComponent && (
                <IconComponent
                    width="30"
                    height="30"
                    stroke={getSVGColor(isMobile)}
                />
            )
        )
    }

    const handleClick = () => {
        if (ID === 'personnel' && !isDropdownOpen && !isMobile) {
            onSelectedItemSideMenu('members')
            setIsOpenPopUpPersonnelMobile(true)
            setIsDropdownOpen((prev) => !prev)
            if (!isDropdownOpen) {
                setDefaultSubItem('members')
            }
        } else if (ID === 'personnel' && isDropdownOpen && !isMobile) {
            setIsOpenPopUpPersonnelMobile(false)
            setIsDropdownOpen((prev) => !prev)
        } else if (ID === 'personnel' && isMobile)
            onSelectedItemSideMenu('membersMenu')
        else onSelectedItemSideMenu(ID)
    }

    const handleSubItemClick = (subItemID) => {
        setDefaultSubItem(subItemID)
        onSelectedItemSideMenu(subItemID)
    }

    return (
        <>
            <div
                className={`${
                    isMobile
                        ? 'hoverAll w-full mx-auto rounded-[10px] h-[50px] flex justify-between px-5 items-center hover:bg-newPrimary hover:text-mainWhite border-[#3745571A]'
                        : `mx-4 max-lg:mx-2 ${isDropdownOpen ? 'h-[10%]' : 'h-[12%]'}`
                }`}
            >
                <li
                    onClick={handleClick}
                    className={`flex w-full h-[70%] py-4 px-2 cursor-pointer my-2
                ${
                    isMobile
                        ? 'text-darkGray gap-6'
                        : 'text-white hover:bg-[#B1C9E9] hover:text-mainWhite gap-2 xl:gap-4'
                } items-center rounded-[14px] 
                ${isSelected ? 'itemMenu' : ''}`}
                >
                    <div className="max-w-[20px] max-h-[20px] xl:max-w-[30px] xl:max-h-[30px] [&>svg]:w-5 [&>svg]:h-5 [&>svg]:xl:w-[30px] [&>svg]:xl:h-[30px]">
                        {renderIcon()}
                    </div>
                    <p className="w-full text-[14px] lg:text-[17px] xl:text-[20px] text-center flex items-center justify-between whitespace-nowrap">
                        {title}
                        {ID === 'personnel' && (
                            <ArrowDropUpSVG
                                width="10"
                                height="6"
                                fill="#F1F1F1"
                                style={{
                                    transform: isDropdownOpen
                                        ? 'rotate(0deg)'
                                        : 'rotate(180deg)',
                                    transition: 'transform 0.3s ease',
                                }}
                            />
                        )}
                    </p>
                </li>
                {/* {isMobile && selectedItemSide === 'members' &&  (
                <PersonnelMenuMobile
                    selectedItemSide={selectedItemSide}
                    onSelectedItemSideMenu={onSelectedItemSideMenu}
                />
            )} */}
                {isMobile && (
                    <div className="cursor-pointer">
                        <ArrowLeftBlack
                            width="25"
                            height="25"
                            stroke="#717171"
                        />
                    </div>
                )}
            </div>
            {ID === 'personnel' && isDropdownOpen && (
                <ul className="dropdown-menu rounded-[20px] space-y-1 mx-2">
                    <li
                        onClick={(e) => {
                            e.stopPropagation()
                            handleSubItemClick('members')
                        }}
                        className={`dropdown-item flex items-center gap-2 text-[12px] lg:text-[16px] whitespace-nowrap p-2 xl:px-4 text-white hover:bg-[#B1C9E9] hover:text-mainWhite rounded-lg cursor-pointer ${
                            defaultSubItem === 'members' ? 'bg-[#B1C9E9]' : ''
                        }`}
                    >
                        {defaultSubItem === 'members' ? (
                            <EllipseFillSVG
                                width="12"
                                height="13"
                                fill="#D9D9D9"
                            />
                        ) : (
                            <EllipseSVG width="12" height="13" fill="#D9D9D9" />
                        )}
                        {lng('personnels')}
                    </li>
                    <li
                        onClick={(e) => {
                            e.stopPropagation()
                            handleSubItemClick('schedule')
                            setIsOpen(false)
                        }}
                        className={`dropdown-item flex items-center gap-2 text-[12px] lg:text-[16px] whitespace-nowrap p-2 xl:px-4 text-white hover:bg-[#B1C9E9] hover:text-mainWhite rounded-lg cursor-pointer ${
                            defaultSubItem === 'schedule' ? 'bg-[#B1C9E9]' : ''
                        }`}
                    >
                        {defaultSubItem === 'schedule' ? (
                            <EllipseFillSVG
                                width="12"
                                height="13"
                                fill="#D9D9D9"
                            />
                        ) : (
                            <EllipseSVG width="12" height="13" fill="#D9D9D9" />
                        )}
                        {lng('schedule')}
                    </li>
                </ul>
            )}
        </>
    )
}

export default SideMenuWrapper
