import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

//SVGS
import ArrowDashRight from '../../../../../images/dashboardImages/ArrowDashRight'
import PersonnelMembersWrapper from '../../PersonnelMembers/PersonnelMembersWrapper/PersonnelMembersWrapper'
import { useEffect } from "react";


const PersonnelMenuMobile = ({ onSelectedItemSideMenu }) => {
    useEffect(() => {
        document.body.style.overflow = "hidden"; 
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const lng = FrontLang('dashboard')
    const { setIsOpenPopUpPersonnelMobile, setSelectedItemSide } =
        useContext(BusinessDashboard)
    const dataMenuPersonnelMobile = [
        {
            id: 'members',
            title: lng('memberspersonnel'),
            des: lng(
                'AddingOrRemovingTeamMembersAndControllingMemberActivities'
            ),
        },
        {
            id: 'schedule',
            title: lng('schedule'),
            des: lng("ManagingTheTeamMembers'ShiftSchedule"),
        },
    ]
    const pageHandler = () => {
        setSelectedItemSide('menu')
        setIsOpenPopUpPersonnelMobile(false)
    }
    return (
        <>
        <div className="fixed top-[12%] left-0 bg-white !z-[30] w-full min-h-full !overflow-y-hidden">
            <div className="h-[63px] border-[#CFC8EB] border-b-[1px] flex items-center justify-end px-4 ">
                <div className="flex items-center justify-between w-[55%]">
                    <p className="text-center text-[#222E44] font-bold">
                        {lng('personnel')}
                    </p>
                    <div className="cursor-pointer" onClick={pageHandler}>
                        <ArrowDashRight
                            width="25"
                            height="25"
                            stroke="#ccc"
                            className="-scale-x-100"
                        />
                    </div>
                </div>
            </div>
            <ul className="px-6">
                {dataMenuPersonnelMobile.map((item) => (
                    <li
                        onClick={() => {
                            onSelectedItemSideMenu(item.id)
                            setIsOpenPopUpPersonnelMobile(false)
                        }}
                        key={item.id}
                        className="w-full h-fit border-[1px] text-[#222E4466] border-[#222E4466] rounded-[10px] px-[16px] py-[8px] my-5"
                    >
                        <strong className="pb-4 text-[18px] font-bold">
                            {item.title}
                        </strong>
                        <p className="text-[14px] font-medium w-[80%] pt-4">
                            {item.des}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
        </>
    )
}

export default PersonnelMenuMobile
