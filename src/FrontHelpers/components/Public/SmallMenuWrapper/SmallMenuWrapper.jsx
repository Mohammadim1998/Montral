import { useContext } from 'react'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'

const SmallMenuWrapper = ({ children }) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <ul
            className={`bg-white text-[#575757] ${isMobile ? 'w-full rounded-t-[10px]' : 'w-[150px] rounded-[10px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] -left-4 top-1 absolute z-50'} `}
        >
            {children}
        </ul>
    )
}

export default SmallMenuWrapper
