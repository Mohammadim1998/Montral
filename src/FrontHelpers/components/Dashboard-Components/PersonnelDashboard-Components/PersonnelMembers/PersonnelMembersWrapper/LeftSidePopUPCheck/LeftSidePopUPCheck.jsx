import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import CheckMenuBar from '../CheckMenuBar/CheckMenuBar'
import PerformanceReview from '../PerformanceReview/PerformanceReview'
import PersonalInformation from '../PersonalInformation/PersonalInformation'
import CloseCircle from '../../../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'

const LeftSidePopUPCheck = ({
    selectedPerssonel,
    handleOpenPopUp,
    setIsOpenPopUp,
    handleSelectedPerssonel,
}) => {
    const { isMobile, selectMenuItem, setSelectMenuItem } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const handleSelectItemMenu = (id) => {
        setSelectMenuItem(id)
    }
    const FeatureMenuData = [
        {
            ID: 'check',
            title: lng('check'),
        },
        {
            ID: 'personal',
            title: lng('personal'),
        },
    ]

    return (
        <div
            className="w-full bg-transparent min-h-full"
        >
            <div className="flex items-center h-[60px] px-5">
                <span className="font-bold w-[90%] items-center text-darkGray text-[18px] leading-[37px]">
                    {selectMenuItem === 'check' && <span>{lng('check')}</span>}
                    {selectMenuItem === 'personal' && (
                        <span>{lng('personal')}</span>
                    )}
                </span>
                <div
                    onClick={handleOpenPopUp}
                    className={`flex items-center cursor-pointer ${isMobile ? 'justify-end w-full' : 'w-[10%] justify-end'}`}
                >
                    <CloseCircle width="25" height="25" stroke="#292D32" />
                </div>
            </div>
            <section
                className={`${isMobile ? 'flex flex-col-reverse h-screen overflow-y-auto pb-32' : 'flex flex-row'}  `}
            >
                <div className={` ${isMobile ? 'w-full' : 'w-[65%]'}`}>
                    {selectMenuItem === 'check' && <PerformanceReview />}
                    {selectMenuItem === 'personal' && (
                        <PersonalInformation
                            selectedPerssonel={selectedPerssonel}
                            handleOpenPopUp={handleOpenPopUp}
                        />
                    )}
                </div>

                <div
                    className={` ${isMobile ? 'w-full' : 'w-[35%] border-[#DCDCDC] border-r-[1px] mx-auto px-2'}`}
                >
                    <CheckMenuBar
                        handleOpenPopUp={handleOpenPopUp}
                        FeatureMenuData={FeatureMenuData}
                        handleSelectItemMenu={handleSelectItemMenu}
                        selectedPerssonel={selectedPerssonel}
                        setIsOpenPopUp={setIsOpenPopUp}
                        handleSelectedPerssonel={handleSelectedPerssonel}
                    />
                </div>
            </section>
        </div>
    )
}

export default LeftSidePopUPCheck
