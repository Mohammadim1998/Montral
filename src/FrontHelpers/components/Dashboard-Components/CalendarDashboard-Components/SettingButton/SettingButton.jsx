import React, { useContext, useState } from 'react'
import SettingSVG from '../../../../images/dashboardImages/SettingSVG'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import CalendarSettings from '../../CalendarDashboard-Components/CalendarSettings/CalendarSettings'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
// import "./SettingButton.css";

const SettingButton = ({
    isOpenPopUpSetting,
    handleOpenPopUpSetting,
    setIsOpenPopUpSetting,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <div
            className={`rounded-full ${isMobile ? 'border-[2px] border-[#F5F6F7] w-[42px] h-[40px] flex items-center justify-center px-2' : 'w-[48px] h-[48px]'}`}
        >
            <div
                onClick={handleOpenPopUpSetting}
                className="hover:bg-lightIndigo hover:fill-lightIndigo py-2 hover:stroke-mainWhite cursor-pointer bg-mainWhite rounded-full flex justify-center items-center"
            >
                <SettingSVG
                    width={isMobile ? 24 : 29}
                    height={isMobile ? 25 : 30}
                />
            </div>
            {isOpenPopUpSetting ? (
                <LeftSidePopUp
                    handleOpenPopUp={handleOpenPopUpSetting}
                    // isOpenPopUp={isOpenPopUpSetting}
                >
                    <CalendarSettings
                        handleOpenPopUp={handleOpenPopUpSetting}
                    />
                </LeftSidePopUp>
            ) : null}
        </div>
    )
}

export default SettingButton
