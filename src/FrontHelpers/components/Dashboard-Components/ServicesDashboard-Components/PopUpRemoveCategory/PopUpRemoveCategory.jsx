import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PopUpRemoveCategory = ({ handleRemoveSelected }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    return (
        <div
            onClick={handleRemoveSelected}
            className={`absolute z-30 flex justify-items-center items-center ${isMobile ? 'w-[80%] h-[40px] mx-auto left-[10%]' : 'w-[60%] h-[60px] left-[20%]'} top-0  bg-redLight text-mainWhite  rounded-[10px] p-3 text-[15px] font-semibold`}
        >
            <p className="text-center mx-auto">
                {lng('theDesiredCategoryHasBeenDeleted')}
            </p>
        </div>
    )
}

export default PopUpRemoveCategory
