import React from 'react'
// Functions
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// SVG
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import ArrowSquareRight from '../../../../images/dashboardImages/ArrowSquareRight'
// Components
import PriceBasedOnTeamMembers from '../../ServicesDashboard-Components/PriceBasedOnTeamMembers/PriceBasedOnTeamMembers'

const PopUpAdvanceSetting = ({
    isMobile,
    handleOpenPopUpAdvanceSetting,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    index,
    changePriceDataHandler,
}) => {
    const lng = FrontLang('dashboard')

    const classNameInput =
        'w-full h-[35px] bg-transparent border-[2px] rounded-[5px] mt-1 px-2 text-darkGray'

    const classNameParagraph = 'text-darkGray text-[12px] font-semibold px-1'

    const options = [
        { value: 20, label: lng('20minutes') },
        { value: 30, label: lng('30minutes') },
        { value: 40, label: lng('40minutes') },
    ]
    const priceType = [
        { value: lng('constantPrice'), label: lng('constantPrice') },
        { value: lng('variable'), label: lng('variable') },
    ]

    const recordPriceDataHandler = () => {
        handleOpenPopUpAdvanceSetting()
    }

    const cancelHandler = () => {
        const newPriceOptionList = pricingOptionData.filter(
            (item, idx) => idx !== index
        )
        setPricingOptionData(newPriceOptionList)
        handleOpenPopUpAdvanceSetting()
    }
    return (
        <div
            className={`bg-mainWhite absolute z-[40] shadow-neumorphism ${isMobile ? 'w-full h-full overflow-y-auto p-5 left-0 bottom-0' : 'top-[8%] left-[10%] p-5 w-[80%] h-[80%] rounded-[20px]'} `}
        >
            <div className="flex justify-between items-center">
                {isMobile ? (
                    <div
                        className="cursor-pointer"
                        onClick={handleOpenPopUpAdvanceSetting}
                    >
                        <ArrowSquareRight
                            height="25"
                            width="25"
                            stroke="#292D32"
                        />
                    </div>
                ) : (
                    ''
                )}
                <h4
                    className={`font-semibold  text-darkGray ${isMobile ? 'text-[13px]' : 'text-[16px]'}`}
                >
                    {lng('advancedPricingSettings')}
                </h4>

                <div
                    onClick={handleOpenPopUpAdvanceSetting}
                    className="cursor-pointer"
                >
                    <CloseCircle height="25" width="25" stroke="#222E44" />
                </div>
            </div>
            <div className="bg-darkGrayLighter h-[1px] w-full my-4"></div>
            <h5
                className={`  text-darkGray pb-3 font-semibold ${isMobile ? 'text-[12px]' : 'text-[14px] '}`}
            >
                {lng('defaultPricingOptions')}
            </h5>
            <section
                className={` ${isMobile ? 'flex flex-col w-full' : 'flex justify-between my-5 w-full'}`}
            >
                <div>
                    <p
                        className={` text-[12px] text-darkGray px-1 ${isMobile ? '' : ' font-semibold '}`}
                    >
                        {lng('pricingName')}
                    </p>
                    <input
                        type="text"
                        className={`w-full h-[35px] bg-transparent  rounded-[5px] mt-1 px-2 text-darkGray ${isMobile ? 'border-[1px] placeholder:text-[12px] mb-1' : 'border-[2px]'}`}
                        name="priceName"
                        placeholder={lng('hairServices')}
                        value={pricingOptionData[index]?.priceName}
                        onChange={() =>
                            changePriceDataHandler(
                                'priceName',
                                pricingOptionData[index]?.priceName
                            )
                        }
                    />
                </div>
                <div>
                    <p
                        className={` text-[12px] text-darkGray px-1 ${isMobile ? '' : ' font-semibold '}`}
                    >
                        {lng('periodOfTime')}
                    </p>
                    <select
                        className={`w-full h-[35px] bg-transparent  rounded-[5px] mt-1 px-2 text-darkGray ${isMobile ? 'border-[1px] text-[12px] mb-1' : 'border-[2px]'}`}
                        id="time"
                        onChange={() =>
                            changePriceDataHandler(
                                'time',
                                pricingOptionData[index]?.time
                            )
                        }
                        value={pricingOptionData[index]?.time}
                        name="time"
                    >
                        <option value="">{lng('20minutes')}</option>
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <p
                        className={` text-[12px] text-darkGray px-1 ${isMobile ? '' : ' font-semibold '}`}
                    >
                        {lng('pricing')}
                    </p>
                    <select
                        className={`w-full h-[35px] bg-transparent  rounded-[5px] mt-1 px-2 text-darkGray ${isMobile ? 'border-[1px] text-[12px] mb-1' : 'border-[2px]'}`}
                        id="priceType"
                        onChange={() =>
                            changePriceDataHandler(
                                'priceType',
                                pricingOptionData[index]?.priceType
                            )
                        }
                        value={pricingOptionData[index]?.priceType}
                        name="priceType"
                    >
                        {priceType.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <p
                        className={` text-[12px] text-darkGray px-1 ${isMobile ? '' : ' font-semibold '}`}
                    >
                        {lng('price')}
                    </p>
                    <input
                        type="number"
                        className={`w-full h-[35px] bg-transparent  rounded-[5px] mt-1 px-2 text-darkGray ${isMobile ? 'border-[1px] placeholder:text-[12px] mb-1' : 'border-[2px]'}`}
                        name="price"
                        value={pricingOptionData[index]?.price}
                        onChange={() =>
                            changePriceDataHandler(
                                'price',
                                pricingOptionData[index]?.price
                            )
                        }
                        placeholder={lng('Toman0')}
                    />
                </div>
            </section>
            <div className="bg-[#222E4445] h-[1px] w-full my-4"></div>
            <h5
                className={`text-darkGray pb-3 font-semibold ${isMobile ? 'text-[12px]' : 'text-[14px] '}`}
            >
                {lng('priceDeterminationByTeamMember')}
            </h5>
            <PriceBasedOnTeamMembers
                index={index}
                specialListTeamMembersMain={specialListTeamMembersMain}
                setSpecialListTeamMembersMain={setSpecialListTeamMembersMain}
                pricingOptionData={pricingOptionData}
                setPricingOptionData={setPricingOptionData}
                isMobile={isMobile}
            />
            <div className="bg-[#222E4445] h-[1px] w-full my-3"></div>
            <div
                className={`${isMobile ? 'flex flex-col' : 'flex justify-between'}`}
            >
                <div className={`flex gap-5 my-3 ${isMobile ? 'order-1' : ''}`}>
                    <button
                        onClick={recordPriceDataHandler}
                        className="bg-darkGray font-semibold rounded-[20px] w-[70px] h-[30px] text-mainWhite"
                    >
                        {lng('record')}
                    </button>
                    <button
                        onClick={cancelHandler}
                        className="text-darkGray font-semibold rounded-[20px] border-[1px] w-[70px] h-[30px] bg-mainWhite"
                    >
                        {lng('cancellation')}
                    </button>
                </div>
                <p
                    className={`font-semibold text-primary py-2 ${isMobile ? 'text-[12px]' : 'order-1 text-[14px]'}`}
                >
                    {lng('resetTheSettingsToDefault')}
                </p>
            </div>
        </div>
    )
}

export default PopUpAdvanceSetting
