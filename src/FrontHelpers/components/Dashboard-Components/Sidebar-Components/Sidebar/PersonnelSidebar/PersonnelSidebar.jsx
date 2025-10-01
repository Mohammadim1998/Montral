'use client'
import React, { useContext } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
// import './Sidebar.css'
// import './SideMenuWrapper.css'
// آیکون‌ها
import CalendarSVG from '../../../../../images/dashboardImages/CalendarSVG'
import ServicesSVG from '../../../../../images/dashboardImages/ServicesSVG'
import CustomersSVG from '../../../../../images/dashboardImages/CustomersSVG'
import SettingsSVG from '../../../../../images/dashboardImages/SettingsSVG'
import ArrowLeftBlack from '../../../../../images/dashboardImages/ArrowLeftBlack'

// Context
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

export default function PersonnelSidebar({ onSelectedItemSideMenu, selectedItemSide }) {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    // فقط منوهای پرسنل
    const menuItems = [
        { ID: 'calendar', title: lng('calendar'), icon: CalendarSVG },
        { ID: 'services', title: lng('services'), icon: ServicesSVG },
        { ID: 'customers', title: lng('customers'), icon: CustomersSVG },
        { ID: 'settings', title: lng('settings'), icon: SettingsSVG },
    ]

    const getSVGColor = (id) =>
        selectedItemSide === id
            ? '#fff'
            : isMobile
                ? '#222E44'
                : '#fff'

    return (
        <div
            className={`sidebar ${
                isMobile
                    ? 'absolute w-full h-screen left-0 top-[20%] bg-white'
                    : 'fixed top-[12%] right-0 h-[84%] m-2 w-[15%] bg-primary rounded-[24px]'
            }`}
        >
            <div
                className={`mx-auto ${
                    isMobile
                        ? 'w-full max-h-full overflow-y-auto'
                        : 'w-full py-3 h-full flex flex-col'
                }`}
            >
                {menuItems.map((item, index) => {
                    const IconComp = item.icon
                    const isSelected = selectedItemSide === item.ID

                    return (
                        <div
                            key={item.ID}
                            className={`m-4`} // فاصله بین آیتم‌ها
                        >
                            <li
                                onClick={() => onSelectedItemSideMenu(item.ID)}
                                className={`flex w-full py-3 px-2 cursor-pointer 
                                ${
                                    isMobile
                                        ? 'text-darkGray gap-6'
                                        : 'text-white hover:bg-[#B1C9E9] hover:text-mainWhite gap-2 xl:gap-4'
                                }
                                items-center rounded-[14px] 
                                ${isSelected ? 'itemMenu' : ''}`}
                            >
                                <div className="max-w-[20px] max-h-[20px] xl:max-w-[30px] xl:max-h-[30px]">
                                    {IconComp && (
                                        <IconComp
                                            width="30"
                                            height="30"
                                            stroke={getSVGColor(item.ID)}
                                        />
                                    )}
                                </div>
                                <p className="w-full text-[14px] lg:text-[17px] xl:text-[20px] text-center whitespace-nowrap">
                                    {item.title}
                                </p>
                            </li>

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
                    )
                })}
            </div>
        </div>
    )
}