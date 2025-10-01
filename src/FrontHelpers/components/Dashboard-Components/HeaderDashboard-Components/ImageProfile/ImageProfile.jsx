import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import ProfileCircleSVG from '@src/FrontHelpers/images/dashboardImages/ProfileCircleSVG'
import { useContext } from 'react'

const ImageProfile = ({ className = '', defaultUser, header }) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <div
            className={`flex flex-col md:flex-row md:gap-1 items-center justify-center ${header ? "w-[80px] md:w-[150px]" : "w-[60px] md:w-[110px]"} mt-4 md:mt-0 h-full ${className}`}
        >
            <ProfileCircleSVG
                width="36"
                height="35"
                stroke={`${isMobile ? '#000' : '#004096'}`}
            />
            <p
                className={`relative text-[10px] md:text-[14px] pt-2 px-1 md:p-0 ${header ? 'max-w-16 md:max-w-28 truncate' : ''}`}
            >
                {defaultUser}
            </p>
        </div>
    )
}

export default ImageProfile
