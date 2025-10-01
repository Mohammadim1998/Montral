import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PopUpAddVacationTime = ({ children, handleClosePopUp , className }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <div
            className={`fixed z-[70] bg-mainWhite rounded-[20px] ${className} ${isMobile ? 'w-[85%] top-[5%] left-[10%]' : 'w-[70%] top-[12%] left-[10%]'}`}
        >
            <div className="flex items-center justify-between p-7">
                <p className="text-[18px] text-[#292D32]">
                    {lng('time')} {lng('leave')}
                </p>
                <div
                    onClick={handleClosePopUp}
                    className="cursor-pointer scale-150"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            <div className="w-full h-[1px] bg-lighterGray"></div>
            {children}
        </div>
    )
}

export default PopUpAddVacationTime
