import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../../images/dashboardImages/CloseCircle'
import ArrowBottomSVG from '../../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../../images/dashboardImages/ArrowTopSVG'
// style
import './PopUpFilter.module.css'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
const PopUpFilter = ({
    handleSelectPersonnelSetting,
    title,
    selectLabel,
    selectMenuData,
    popUpName,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [isOpenDropDown, setIsOpenDropDown] = useState(false)
    const [isOpenDropDownTwo, setIsOpenDropDownTwo] = useState(false)

    const handleIsOpenDropDown = (type) => {
        if (type === 'first') {
            setIsOpenDropDown((prev) => !prev)
        } else if (type === 'second') {
            setIsOpenDropDownTwo((prev) => !prev)
        }
    }

    const secondSelectMenuData = [
        { id: 'CustomerSignUpDate', title: lng('CustomerSignUpDate') },
        {
            id: 'LastRegisteredCustomers',
            title: lng('LastRegisteredCustomers'),
        },
        {
            id: 'firstRegisteredCustomers',
            title: lng('firstRegisteredCustomers'),
        },
    ]

    const [selectedItemDropDown, setSelectedItemDropDown] = useState(
        selectMenuData[0].title
    )
    const [SecondSelectedItemDropDown, setSecondSelectedItemDropDown] =
        useState(secondSelectMenuData[0].title)

    const handleSelectedItemDropDown = (title, type) => {
        if (type === 'first') {
            setSelectedItemDropDown(title)
        } else if (type === 'second') {
            setSecondSelectedItemDropDown(title)
        }
    }

    const clearFiltersHandler = () => {
        setSelectedItemDropDown(selectMenuData[0].title)
        setSecondSelectedItemDropDown(secondSelectMenuData[0].title)
    }

    return (
        <div
            className={`fixed z-[60] inset-0 m-auto flex justify-between flex-col  shadow-neumorphism  bg-mainWhite 
         ${isMobile ? 'w-full h-full' : 'w-[500px] h-[384px] rounded-[20px]'}
        `}
        >
            {isMobile ? (
                <div className="flex flex-col w-full p-5">
                    <div
                        className="flex justify-end cursor-pointer"
                        onClick={handleSelectPersonnelSetting}
                    >
                        <CloseCircle stroke="black" width={24} />
                    </div>
                    <p className="text-[14px] font-bold text-darkGray">
                        {title}
                    </p>
                </div>
            ) : (
                <div className="flex h-[70px] justify-end gap-52 p-5">
                    <p className="text-[14px] font-bold text-darkGray">
                        {title}
                    </p>
                    <div
                        onClick={handleSelectPersonnelSetting}
                        className="cursor-pointer"
                    >
                        <CloseCircle width="20" height="20" stroke="#222E44" />
                    </div>
                </div>
            )}
            <div
                className={`w-full py-6 ${isMobile ? '' : 'border-y-[1px]'} h-full border-darkGrayLighter  flex flex-col  items-center`}
            >
                <div className={`${isMobile ? 'w-full px-4' : ''}`}>
                    <p className="">{selectLabel}</p>
                    <div
                        onClick={() => handleIsOpenDropDown('first')}
                        className={`${isMobile ? 'w-full' : 'w-[460px]'} relative flex px-3 cursor-pointer h-[35px] border-[1px] border-lightGray rounded-[5px] mt-3 justify-between items-center`}
                    >
                        <p className="text-darkGray text-[13px]">
                            {selectedItemDropDown}
                        </p>
                        {isOpenDropDown ? (
                            <ArrowTopSVG width="15" height="15" />
                        ) : (
                            <ArrowBottomSVG width="15" height="15" />
                        )}
                        {isOpenDropDown && (
                            <ul
                                className={`${isMobile ? 'w-full' : 'w-[460px]'} absolute z-50 dropdown left-0 top-[34px] bg-mainWhite border-[1px] border-lightGray rounded-[5px]`}
                            >
                                {selectMenuData?.map((item) => (
                                    <li
                                        key={item.id}
                                        onClick={() =>
                                            handleSelectedItemDropDown(
                                                item.title,
                                                'first'
                                            )
                                        }
                                        className="w-full text-darkGray text-[12px] px-2 h-[35px] pt-1 hover:bg-primaryLess"
                                    >
                                        {item.title}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                {popUpName === 'customer' && (
                    <div className={`${isMobile ? 'w-full px-4' : ''}`}>
                        <p className="pt-8">تاریخ ثبت نام کاربران</p>

                        <div
                            onClick={() => handleIsOpenDropDown('second')}
                            className={`${isMobile ? 'w-full' : 'w-[460px]'} relative flex px-3 cursor-pointer h-[35px] border-[1px] border-lightGray rounded-[5px] mt-3 justify-between items-center`}
                        >
                            <p className="text-darkGray text-[13px]">
                                {SecondSelectedItemDropDown}
                            </p>
                            {isOpenDropDown ? (
                                <ArrowTopSVG width="15" height="15" />
                            ) : (
                                <ArrowBottomSVG width="15" height="15" />
                            )}
                            {isOpenDropDownTwo && (
                                <ul
                                    className={`${isMobile ? 'w-full' : 'w-[460px]'} absolute left-0 z-50 top-[34px] bg-mainWhite border-[1px] border-lightGray rounded-[5px]`}
                                >
                                    {secondSelectMenuData?.map((item) => (
                                        <li
                                            onClick={() =>
                                                handleSelectedItemDropDown(
                                                    item.title,
                                                    'second'
                                                )
                                            }
                                            className="w-full text-darkGray text-[12px] px-2 h-[35px] pt-1 hover:bg-primaryLess"
                                        >
                                            {item.title}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="flex justify-between h-[120px] items-center my-auto mx-5">
                <div className="flex gap-5">
                    <button className="bg-darkGray text-mainWhite text-[12px] w-[90px] h-[30px] rounded-[20px]">
                        {lng('run')}
                    </button>
                    <button
                        onClick={handleSelectPersonnelSetting}
                        className="border-[1px] border-mainSlate bg-mainWhite text-[12px] w-[90px] h-[30px] rounded-[20px]"
                    >
                        {lng('cancellation')}
                    </button>
                </div>
                <p
                    onClick={clearFiltersHandler}
                    className="text-[13px] cursor-pointer text-darkGray"
                >
                    {lng('clearFilters')}
                </p>
            </div>
        </div>
    )
}

export default PopUpFilter
