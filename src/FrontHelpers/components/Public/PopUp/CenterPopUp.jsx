import { useContext } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const CenterPopUp = ({ children }) => {
    const { isMobile } = useContext(BusinessDashboard)

    return (
        <div
            className={`fixed z-[70] bg-mainWhite md:w-1/2 md:top-[20%] md:left-[25%] rounded-[20px] ${isMobile ? `w-[80%] left-[10%]` : `lg:left-[25%]`}`}
        >
            {children}
        </div>
    )
}

export default CenterPopUp
