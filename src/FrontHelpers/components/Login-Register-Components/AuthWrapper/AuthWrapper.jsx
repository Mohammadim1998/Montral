import ArrowRightSVG from '@src/FrontHelpers/images/dashboardImages/ArrowRightSVG'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import React, { useContext } from 'react'

const AuthWrapper = ({ children ,onBack  }) => {
    const { isMobile } = useContext(BusinessDashboard)

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F0F4F9]">
            <button onClick={onBack } className="absolute top-4 right-4 flex items-center justify-center text-white bg-primary rounded-lg px-2 py-1 text-sm">
                <ArrowRightSVG fill="#fff" width="25" height="25" />
                {!isMobile && <span className="ml-2">بازگشت</span>}
            </button>

            <div className="flex flex-col items-center space-y-6">
                <img
                    src="/icon/logo4.svg"
                    alt="logo"
                    className="w-[150px] h-[70px]"
                />
                {children}
            </div>
        </div>
    )
}

export default AuthWrapper
