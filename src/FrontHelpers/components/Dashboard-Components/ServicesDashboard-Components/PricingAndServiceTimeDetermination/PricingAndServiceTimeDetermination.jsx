import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import PriceOptionForm from '../PriceOptionForm/PriceOptionForm'

const PricingAndServiceTimeDetermination = ({
    pricingOptionData,
    setPricingOptionData,
    errors,
}) => {
    const { isMobile, isEditMode } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="Pricing"
            >
                <div>{lng('pricing')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <h3 className="text-[18px] md:text-[20px]">
                    {lng('pricingAndServiceTimeDetermination')}
                </h3>
                {pricingOptionData?.map((item, index) => (
                    <PriceOptionForm
                        key={index}
                        pricingOptionData={pricingOptionData}
                        setPricingOptionData={setPricingOptionData}
                        index={index}
                        isEditMode={isEditMode}
                        errors={errors}
                    />
                ))}
            </div>
        </>
    )
}

export default PricingAndServiceTimeDetermination
