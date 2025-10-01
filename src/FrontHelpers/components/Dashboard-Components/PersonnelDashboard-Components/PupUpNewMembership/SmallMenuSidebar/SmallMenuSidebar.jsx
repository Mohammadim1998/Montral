import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import ProfileAddSVG from '../../../../../images/dashboardImages/ProfileAddSVG'
import Profile from '../../../../../images/dashboardImages/Profile'
import ShopSVG from '../../../../../images/dashboardImages/ShopSVG'
import SettingSVG from '../../../../../images/dashboardImages/SettingsSVG'
import './SmallMenuSidbar.css'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

const SmallMenuSidebar = ({
    handleSelectsmallMenubar,
    handleselectProfile,
    selectedItemMenubar,
    compoName
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const smallMenuData = [
        { id: 'branch', title: lng('branch') },
        { id: 'settings', title: lng('settings') },
    ]
    const smallMenuDataMobile = [
        {
            id: 'profile',
            title: lng('profile'),
            imageSrc: (
                <Profile
                    width="30"
                    height="30"
                    // fill="#004096"
                    // stroke="#E7EFFA"
                    stroke="#004096"
                />
            ),
        },
        // {
        //     id: 'branch',
        //     title: lng('branch'),
        //     imageSrc: <ShopSVG width="30" height="30" stroke="#E7EFFA" />,
        // },
        {
            id: 'settings',
            title: lng('settings'),
            imageSrc: (
                <SettingSVG
                    width="30"
                    height="30"
                    stroke="#004096"
                    className="svgColorMenu"
                />
            ),
        },
    ]
    const smallMenuCustomerData = [
        {
            id: 'profile',
            title: lng('profile'),
            imageSrc: (
                <Profile
                    width="30"
                    height="30"
                    // fill="#004096"
                    // stroke="#E7EFFA"
                    stroke="#004096"
                />
            ),
        },
        {
            id: 'services',
            title: lng('services'),
            imageSrc: (
                <Profile
                    width="30"
                    height="30"
                    // fill="#004096"
                    // stroke="#E7EFFA"
                    stroke="#004096"
                />
            ),
        },
        {
            id: 'branch',
            title: lng('branch'),
            imageSrc: <ShopSVG width="30" height="30" stroke="#E7EFFA" />,
        },
        {
            id: 'settings',
            title: lng('settings'),
            imageSrc: <SettingSVG width="30" height="30" stroke="#004096" />,
        },
    ]
    const MenuDataSelector = compoName === 'PersonnelCompo' ? smallMenuDataMobile : smallMenuCustomerData
    return (
        <div className={`${isMobile ? '' : 'w-[25%]'}`}>
            {isMobile ? (
                <ul className=" w-full flex justify-around border-b-[1px] border-primaryLess pb-3 ">
                    {MenuDataSelector?.map((item) => (
                        <li
                            onClick={() => handleSelectsmallMenubar(item.title)}
                            className=" text-center"
                            key={item.id}
                        >
                            <div
                                className={`hoverStyle ${selectedItemMenubar === item.title ? 'bg-primary svgColorMenu' : ' bg-lightIndigo'} rounded-[15px] w-10 h-10 p-2 flex justify-center items-center`}
                            >
                                {item.imageSrc}
                            </div>
                            <p className="text-[12px] text-primary pt-2">
                                {item.title}
                            </p>
                        </li>
                    ))}
                </ul>
            ) : (
                <div
                    className={`w-full h-[300px] p-5 text-darkGray bg-mainWhite rounded-[10px] border-[2px] border-darkGrayLess`}
                >
                    <p className="h-[30px] text-[15px] my-1 font-semibold rounded-[10px] flex items-center px-3">
                        {lng('personal')}
                    </p>

                    <span
                        onClick={handleselectProfile ? handleselectProfile : null}
                        className={`w-full h-[30px] hover:bg-primaryLess rounded-[10px] flex items-center px-3 cursor-pointer ${selectedItemMenubar === 'پروفایل' ? 'bg-primaryLess' : ''}`}
                    >
                        {lng('profile')}
                    </span>

                    <div className="h-[1px] w-full bg-darkGrayLess my-3"></div>
                    <p className="w-full h-[30px] text-[15px] my-2 font-semibold rounded-[10px] flex items-center px-3">
                        {lng('workSpace')}
                    </p>
                    <ul>
                        {smallMenuData.map((item) => (
                            <div
                                key={item.id}
                                className={`flex justify-between items-center hover:bg-primaryLess rounded-[10px] mt-2 px-1 ${selectedItemMenubar === item.title ? 'bg-primaryLess' : ''}`}
                            >
                                <li
                                    onClick={() =>
                                        handleSelectsmallMenubar(item.title)
                                    }
                                    key={item.id}
                                    className="w-full h-[30px]   flex items-center px-3 cursor-pointer"
                                >
                                    {item.title}
                                </li>

                                {item.title === 'شعبه' && (
                                    <span className="bg-primaryLess mx-2 px-1 text-[10px] rounded-full"></span>
                                )}
                                {item.title === 'تنظیمات' && ''}
                            </div>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default SmallMenuSidebar
