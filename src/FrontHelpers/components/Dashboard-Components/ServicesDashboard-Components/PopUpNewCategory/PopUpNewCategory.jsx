import React, { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PopUpNewCategory = ({
    children,
    isAddCategoryPage,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <div
            className={`fixed z-[70] bg-mainWhite md:w-1/2 md:top-[15%] md:left-[25%] rounded-[20px] ${isMobile ? `w-[80%] top-[10%] left-[10%]` : ` lg:w-[30%] lg:left-[35%]`}`}
        >
            <div className="flex justify-between px-5 py-3">
                <h3 className="text-[18px] text-[#292D32]">
                    {lng('AddServiceCategories')}
                </h3>
            </div>
            {children}
        </div>
    )
}

export default PopUpNewCategory
