import React from 'react'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'

const HeaderDashboard = ({ handleOverlay }) => {
    return (
        // <nav className="absolute bg-slateGray nav h-[78px] w-[75%]  right-[25%]">
        <NavHeader handleOverlay={handleOverlay} />
        // </nav>
    )
}

export default HeaderDashboard
