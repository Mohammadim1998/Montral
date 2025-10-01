import React from 'react'
// Functions
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const PriceBasedOnTeamMembers = ({
    isMobile,
    specialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    index,
}) => {
    const lng = FrontLang('dashboard')
    console.log(pricingOptionData)
    const classNameInput =
        'w-[200px] h-[35px] bg-transparent border-[1px] border-darkGrayLess rounded-[5px] mt-1 px-2 text-darkGray'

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
    const changeHandler = (e, memberIndex) => {
        const { name, value } = e.target
        let newObj = {}
        const membersList = specialListTeamMembersMain
        const condition = pricingOptionData[index][
            'specialListTeamMembers'
        ].find((item) => item.specialistID === membersList[memberIndex]._id)
        const indexFinder = pricingOptionData[index][
            'specialListTeamMembers'
        ].findIndex(
            (item) => item.specialistID === membersList[memberIndex]._id
        )
        if (condition) {
            newObj = condition
        }
        newObj[name] = value
        newObj.specialistID = membersList[memberIndex]._id
        if (condition) {
            pricingOptionData[index]['specialListTeamMembers'][indexFinder] =
                newObj
        } else {
            pricingOptionData[index]['specialListTeamMembers']?.push(newObj)
        }
        console.log(pricingOptionData)
        setPricingOptionData(pricingOptionData)
    }
    console.log(specialListTeamMembersMain)
    return (
        <div
            className={`w-full h-[130px] overflow-y-auto  bg-grayDark  ${isMobile ? 'p-3' : ' p-5 mt-3'}`}
        >
            <h4
                className={`font-semibold text-darkGray ${isMobile ? 'text-[12px]' : ' text-[14px]'}`}
            >
                {lng('priceBasedOnTeamMembers')}
            </h4>
            <p
                className={` text-darkGray pt-2 ${isMobile ? 'text-[12px]' : ' text-[14px]'}`}
            >
                {lng('addPricingOptionsForEachTamMember')}
            </p>
            {specialListTeamMembersMain?.map((item, memberIndex) => (
                <div
                    key={memberIndex}
                    className="flex justify-between mt-3 items-center"
                >
                    <div>
                        <img
                            className="w-[50px] h-[50px] rounded-full"
                            src={item.imgSrc}
                        />
                    </div>
                    <p className="font-semibold text-darkGray ">
                        {item.FirstName}
                        {item.LastName}
                    </p>
                    <div>
                        <p className={classNameParagraph}>
                            {lng('periodOfTime')}
                        </p>
                        <select
                            className={classNameInput}
                            id="time"
                            onChange={(e) => changeHandler(e, memberIndex)}
                            name="time"
                            value={
                                pricingOptionData[index]?.specialListTeamMembers[
                                    memberIndex
                                ]?.time
                            }
                        >
                            {options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <p className={classNameParagraph}>{lng('pricing')}</p>
                        <select
                            className={classNameInput}
                            id="priceType"
                            onChange={(e) => changeHandler(e, memberIndex)}
                            name="priceType"
                            value={
                                pricingOptionData[index]?.specialListTeamMembers[
                                    memberIndex
                                ]?.priceType
                            }
                        >
                            {priceType.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <p className={classNameParagraph}>{lng('price')}</p>
                        <input
                            className={classNameInput}
                            type="text"
                            placeholder={lng('Toman0')}
                            name="price"
                            onChange={(e) => changeHandler(e, memberIndex)}
                            value={
                                pricingOptionData[index]?.specialListTeamMembers[
                                    memberIndex
                                ]?.price
                            }
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default PriceBasedOnTeamMembers
