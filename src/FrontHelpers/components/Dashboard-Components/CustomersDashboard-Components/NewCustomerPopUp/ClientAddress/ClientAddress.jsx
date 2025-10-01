import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { useContext } from 'react'

const ClientAddress = ({ profileFormData, profileFormChangeHandler }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="addressLocation"
            >
                <div>{lng('addressLocation')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={`${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full">
                    <div>
                        <h3 className="mb-2 text-[16px] text-[#292D32]">
                            {lng('address')} <Optional />
                        </h3>
                        <textarea
                            className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto min-h-[130px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg leading-6 ${isMobile ? 'border text-[14px] py-1' : 'border-2 py-2'}`}
                            type="text"
                            placeholder="ستارخان،خیابان فرصت شیرازی،کوچه رز،پلاک 34،واحد 4"
                            name="Address"
                            onChange={(e) => profileFormChangeHandler(e)}
                            value={profileFormData?.Address}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default ClientAddress
