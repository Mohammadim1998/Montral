import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
// import "./SettingsDashboard.css";

const SettingsDashboard = () => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <div
            className={`absolute ${isMobile ? 'w-full top-[22%]' : 'w-[80%] right-[18%] top-[15%]'} `}
        >
            <div className="w-full min-h-screen px-6">SettingsDashboard</div>
        </div>
    )
}

export default SettingsDashboard
