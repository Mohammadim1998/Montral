import { useContext, useEffect, useRef, useState } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import ArrowBottomSVG from '@src/FrontHelpers/images/dashboardImages/ArrowBottomSVG'
import Required from '@src/FrontHelpers/components/Public/common/Required'
import { useMockData } from '@src/context/MockDataProvider'

function PriceOptionForm({
    pricingOptionData,
    setPricingOptionData,
    index,
    errors,
}) {
    const {
        isMobile,
        editedServiceCon,
        priceValue,
        setPriceValue,
        setSelectedTimeValue,
        selectedPriceType,
        setSelectedPriceType,
        isEditMode,
    } = useContext(BusinessDashboard)
    const { timeOptions } = useMockData()

    const lng = FrontLang('dashboard')
    const [selectedTimeUnit, setSelectedTimeUnit] = useState('')
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [selectedTime, setSelectedTime] = useState(false)
    const dropdownRef = useRef()
    const [dropdownTimeOpen, setDropdownTimeOpen] = useState(false)
    const timeDropdownRef = useRef()

    const [priceType, setPriceType] = useState([
        { value: 'constantPrice', label: lng('constantPrice') },
        { value: 'variable', label: lng('variable') },
    ])
    const changePriceDataHandler = (name, value) => {
        const arr = new Array(...pricingOptionData)
        arr[index][name] = value

        setPricingOptionData(arr)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setDropdownOpen(false)
            }
            if (
                timeDropdownRef.current &&
                !timeDropdownRef.current.contains(e.target)
            ) {
                setDropdownTimeOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])
    useEffect(() => {
        if (isEditMode && editedServiceCon) {
            console.info(isEditMode)

            setSelectedPriceType(editedServiceCon?.Price[0]?.type || '')
            setSelectedTimeUnit(editedServiceCon?.Price?.[0]?.time?.unit || '')
            setPriceValue(
                pricingOptionData[0].price ||
                    editedServiceCon?.Price?.[0]?.value
            )
        } else {
            setSelectedPriceType(priceType[0]?.value || '')
        }
    }, [isEditMode, editedServiceCon])
    useEffect(() => {
        if (selectedTimeUnit !== '') {
            const value = editedServiceCon?.Price?.[0]?.time?.value
            const matchedOption = timeOptions.find((opt) => opt.value === value)
            if (matchedOption) {
                setSelectedTime(matchedOption.label)
            }
        }
    }, [selectedTimeUnit, timeOptions, editedServiceCon])

    useEffect(() => {
        changePriceDataHandler('time', timeOptions[0]?.value)
        changePriceDataHandler('priceType', priceType[0]?.value)
    }, [])

    return (
        <div
            className={`mt-3 ${isMobile ? 'flex flex-col [&>div]:w-full [&>div]:mb-5' : 'w-full p-5'} `}
        >
            {pricingOptionData?.map((item, index) => (
                <div
                    className={`mt-3 ${isMobile ? 'flex flex-col [&>div]:w-full [&>div]:mb-5' : 'w-full p-5'} `}
                >
                    <div
                        className={`flex flex-col justify-between items-center gap-5`}
                    >
                        <div className="flex-col md:flex-row flex justify-between items-center gap-5 [&>div]:w-full md:[&>div]:w-1/3 w-full">
                            <div>
                                <h3
                                    className={`mb-2 text-[16px] text-[#292D32] ${isMobile ? 'text-[12px]' : ' text-[15px]'}`}
                                >
                                    {lng('periodOfTime')}
                                </h3>
                                <div
                                    ref={timeDropdownRef}
                                    className={`relative border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-[#808080] rounded-lg flex items-center justify-between ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    } cursor-pointer`}
                                    onClick={() =>
                                        setDropdownTimeOpen((prev) => !prev)
                                    }
                                >
                                    <span>
                                        {selectedTime
                                            ? lng(selectedTime)
                                            : timeOptions.find(
                                                  (opt) =>
                                                      opt.value ===
                                                      (Math.floor(
                                                          editedServiceCon
                                                              ?.Price?.[0]?.time
                                                              ?.value
                                                      ) ||
                                                          Math.floor(
                                                              timeOptions[0]
                                                                  ?.value
                                                          ))
                                              )?.label}
                                    </span>
                                    <span
                                        className={`transform transition-transform duration-300 ${dropdownTimeOpen ? 'rotate-180' : 'rotate-0'}`}
                                    >
                                        <ArrowBottomSVG
                                            width="15"
                                            height="15"
                                            className="[&>*]:!fill-[#292D32]"
                                        />
                                    </span>

                                    {dropdownTimeOpen && (
                                        <ul className="absolute top-[105%] left-0 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg z-50">
                                            {timeOptions.map((option) => (
                                                <li
                                                    key={option.value}
                                                    onClick={() => {
                                                        setSelectedTime(
                                                            option.label
                                                        )
                                                        setSelectedTimeValue(
                                                            option.value
                                                        )
                                                        changePriceDataHandler(
                                                            'time',
                                                            option.value
                                                        )
                                                    }}
                                                    className={`px-3 py-2 flex items-center gap-2 text-[#808080] cursor-pointer hover:bg-[#E1E1E1] ${
                                                        selectedTime ===
                                                        option.label
                                                            ? 'bg-[#F3F3F3]'
                                                            : ''
                                                    }`}
                                                >
                                                    {option.label}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                            <div>
                                <h3
                                    className={`mb-2 text-[16px] text-[#292D32] ${isMobile ? 'text-[12px]' : ' text-[15px]'}`}
                                >
                                    {lng('pricingType')}
                                </h3>
                                <div
                                    ref={dropdownRef}
                                    className={`relative border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-[#808080] rounded-lg flex items-center justify-between ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    } cursor-pointer`}
                                    onClick={() =>
                                        setDropdownOpen((prev) => !prev)
                                    }
                                >
                                    <span>
                                        {lng(selectedPriceType) ||
                                            lng(priceType[0].label)}
                                    </span>
                                    <span
                                        className={`transform transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : 'rotate-0'}`}
                                    >
                                        <ArrowBottomSVG
                                            width="15"
                                            height="15"
                                            className="[&>*]:!fill-[#292D32]"
                                        />
                                    </span>

                                    {dropdownOpen && (
                                        <ul className="absolute top-[105%] left-0 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg z-50">
                                            {priceType.map((option) => (
                                                <li
                                                    key={option.value}
                                                    onClick={() => {
                                                        setSelectedPriceType(
                                                            option.value
                                                        )
                                                        changePriceDataHandler(
                                                            'priceType',
                                                            option.value
                                                        )
                                                    }}
                                                    className={`px-3 py-2 flex items-center gap-2 text-[#808080] cursor-pointer hover:bg-[#E1E1E1] ${
                                                        selectedPriceType ===
                                                        option.value
                                                            ? 'bg-[#F3F3F3]'
                                                            : ''
                                                    }`}
                                                >
                                                    {option.label}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                            <div>
                                <h3
                                    className={`mb-2 text-[16px] text-[#292D32] ${isMobile ? 'text-[12px]' : ' text-[15px]'}`}
                                >
                                    {lng('price')}
                                    <Required />
                                </h3>
                                <div className="relative">
                                    <h4 className="text-primary text-[14px] md:text-[16px] absolute top-2 right-3">
                                        {lng('Toman')}
                                    </h4>
                                    <input
                                        className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] text-left rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                        name="price"
                                        placeholder="0"
                                        onChange={(e) => {
                                            changePriceDataHandler(
                                                'price',
                                                Math.floor(
                                                    e.currentTarget.value
                                                )
                                            )
                                            setPriceValue(e.target.value)
                                        }}
                                        defaultValue={priceValue}
                                    />
                                </div>
                                {errors?.price && (
                                    <p className="text-red text-[14px] mt-1">
                                        {errors.price}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default PriceOptionForm
