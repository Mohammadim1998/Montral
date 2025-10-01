import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PopUpPersonnelSchedule = ({ children, handleClosePopUp }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <div
            className={`fixed z-[70] bg-mainWhite p-4 rounded-[20px] ${isMobile ? 'w-[85%] top-[5%] left-[10%]' : 'w-[70%] top-[12%] left-[10%]'}`}
        >
            <div className="flex justify-between p-5">
                <p className="text-[22px] font-semibold text-[#292D32]">
                    {lng('closureOfTheBarberShop')}
                </p>
                <div
                    onClick={handleClosePopUp}
                    className="cursor-pointer scale-150 ml-3"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            {children}
        </div>
    )
}

export default PopUpPersonnelSchedule
