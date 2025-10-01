import React, { useContext } from 'react'
import LogoSVG from '../../../../images/dashboardImages/LogoSVG'
import SideMenu from '../SideMenu/SideMenu'
import './Sidebar.css'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const Sidebar = ({
    onSelectedItemSideMenu,
    selectedItemSide,
    handleOpenSearch,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <div
            className={`sidebar ${isMobile ? 'absolute w-full h-screen left-0 top-[20%] bg-white' : 'fixed top-[12%] right-0 h-[84%] m-2 w-[15%] bg-primary rounded-[24px]'} `}
        >
            <SideMenu
                onSelectedItemSideMenu={onSelectedItemSideMenu}
                selectedItemSide={selectedItemSide}
                handleOpenSearch={handleOpenSearch}
            />
        </div>
    )
}

export default Sidebar
