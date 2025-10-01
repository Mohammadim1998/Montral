import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SuccessBubblesSVG from '../../../../images/dashboardImages/SuccessBubblesSVG'
import BubblesSVG from '../../../../images/dashboardImages/BubblesSVG'

const SuccessfulUploadPopUpPage = ({
    successfulMessage,
    handleOpenUploadAllCustomer,
    handleOpenPopUp,
    isBanner,
}) => {
    const { setSelectedItemSide } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const handleChangePage = () => {
        handleOpenUploadAllCustomer()
        isBanner ? null : handleOpenPopUp()
        setSelectedItemSide('customers')
    }
    return (
        <div
            className={`rounded-[20px] bg-[#EBECF0] justify-between gap-[50px] flex items-end flex-col px-9 py-[35px] lg:w-[646px] h-[344.93px] overflow-y-auto shadow-neumorphism m-auto`}
        >
            <div className="m-auto flex flex-col gap-9">
                <div className="lg:w-[438px] h-[132px] bg-[#03A65A] relative rounded-[32px]">
                    <div className="overflow-hidden w-full h-full relative px-6 flex flex-col justify-center rounded-[32px]">
                        <p className="text-[24px] max-md:text-[20px] text-white">
                            {lng('uploadedSuccessfully')}
                        </p>
                        <p className="text-[15px] mt-2 max-md:text-[13px] text-white">
                            {successfulMessage}
                        </p>
                        <BubblesSVG className="absolute left-0 bottom-0 max-lg:scale-75 max-lg:-left-[10px] max-lg:-bottom-[10px]" />
                    </div>
                    <SuccessBubblesSVG className="absolute left-5 -top-10 max-lg:scale-75 max-lg:-left-[10px] max-lg:-bottom-[10px]" />
                </div>
                <button
                    onClick={handleChangePage}
                    className="bg-[#03A65A] text-[20px] flex items-center justify-center p-[8px] rounded-[20px] text-white lg:w-[438px] h-[42px]"
                >
                    {lng('accept')}
                </button>
            </div>
        </div>
    )
}

export default SuccessfulUploadPopUpPage
