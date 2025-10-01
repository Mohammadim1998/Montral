'use client'
import React, { useContext } from 'react'
import SideMenuWrapper from '../SideMenuWrapper/SideMenuWrapper'

import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
// SVGS
import ProfileSVG from '@src/FrontHelpers/images/dashboardImages/ProfileSVG'
import CalendarSVG from '@src/FrontHelpers/images/dashboardImages/CalendarSVG'
import ServicesSVG from '@src/FrontHelpers/images/dashboardImages/ServicesSVG'
import PersonnelSVG from '@src/FrontHelpers/images/dashboardImages/PersonnelSVG'
import CustomersSVG from '@src/FrontHelpers/images/dashboardImages/CustomersSVG'
import ReportsSVG from '@src/FrontHelpers/images/dashboardImages/ReportsSVG'
import SettingSVG from '@src/FrontHelpers/images/dashboardImages/SettingSVG'
import LogoutSVG from '@src/FrontHelpers/images/dashboardImages/LogoutSVG'

const SideMenu = ({ onSelectedItemSideMenu, selectedItemSide }) => {
    const { isMobile, userRole, userAccess } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const SideBarMenuData = [
        {
            ID: 'profile',
            title: lng('yourProfile'),
            imageSrc: <ProfileSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: true,
        },
        {
            ID: 'calendar',
            title: lng('calendar'),
            imageSrc: <CalendarSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: false,
        },
        {
            ID: 'services',
            title: lng('services'),
            imageSrc: <ServicesSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: false,
        },
        {
            ID: 'personnel',
            title: lng('personnel'),
            imageSrc: <PersonnelSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: true,
        },
        {
            ID: 'customers',
            title: lng('customers'),
            imageSrc: <CustomersSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: false,
        },
        {
            ID: 'reports',
            title: lng('reports'),
            imageSrc: <ReportsSVG width="40" height="40" stroke="#fff" />,
            ownerOnly: true,
        },
        {
            ID: 'settings',
            title: lng('settings'),
            imageSrc: (
                <SettingSVG
                    width="40"
                    height="40"
                    stroke="#fff"
                    className="svgColor"
                />
            ),
            ownerOnly: false,
        },
        {
            ID: 'logout',
            title: lng('logout'),
            imageSrc: <LogoutSVG width="30" height="30" stroke="#fff" />,
            ownerOnly: true,
        },
    ]

    // فیلتر کردن منو براساس نقش
    const filteredMenu = SideBarMenuData.filter(
        (item) =>
            !item.ownerOnly ||
            userRole === 'owner' ||
            (userRole === 'specialist' && userAccess === 'fullAccess')
    )

    return (
        <div
            className={`mx-auto ${
                isMobile
                    ? 'w-full max-h-full overflow-y-auto flex flex-col gap-2'
                    : 'w-full py-3 h-full flex flex-col gap-2'
            }`}
        >
            {filteredMenu.map((item) => (
                <SideMenuWrapper
                    key={item.ID}
                    ID={item.ID}
                    title={item.title}
                    onSelectedItemSideMenu={onSelectedItemSideMenu}
                    selectedItemSide={selectedItemSide}
                />
            ))}
        </div>
    )
}

export default SideMenu
