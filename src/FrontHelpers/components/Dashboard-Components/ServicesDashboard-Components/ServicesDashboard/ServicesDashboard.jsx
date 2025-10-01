import React, { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ListOfServices from '../../ServicesDashboard-Components/ListOfServices/ListOfServices'
import Banner from '../ServicesDashboard/Banner'
import CategoryOfServices from '../ServicesDashboard/CategoryOfServices'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const ServicesDashboard = ({
    isOpenBottomPopUp,
    handleOpenBottomPopUp,
    sendServiceDataHandler,
    categoryName,
    setCategoryName,
    setCategoryID,
    categoryID,
    basicServiceData,
    setBasicServiceData,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    menuOptions,
    handleCloseFullPopUp,
    selected,
    setSelected,
    handleOpenFullPopUp,
    isOpenFullPopUp,
    workExamplePhoto,
    setWorkExamplePhoto,
    emptyService,
}) => {
    const { isMobile,userRole,
userAccess } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <>
            <div
                className={`absolute pb-10  ${isMobile ? 'w-full top-[20%] p-3' : 'w-[85%] right-[15%] top-[11.5%]'} `}
            >
                <div
                    className={`relative overflow-y-auto services w-full min-h-screen ${isMobile ? '' : ' px-10'} `}
                >
                   {(userRole === 'owner' ||
                        (userRole === 'specialist' &&
                            userAccess === 'fullAccess')) && ( <Banner list={lng('services')} btnTitle={lng("guideOfAddservices")} />)}
                    <ListOfServices
                        isOpenBottomPopUp={isOpenBottomPopUp}
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        isOpenFullPopUp={isOpenFullPopUp}
                        handleOpenFullPopUp={handleOpenFullPopUp}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryName={setCategoryName}
                        setCategoryID={setCategoryID}
                        basicServiceData={basicServiceData}
                        setBasicServiceData={setBasicServiceData}
                        specialListTeamMembersMain={specialListTeamMembersMain}
                        setSpecialListTeamMembersMain={
                            setSpecialListTeamMembersMain
                        }
                        pricingOptionData={pricingOptionData}
                        setPricingOptionData={setPricingOptionData}
                        menuOptions={menuOptions}
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        selected={selected}
                        setSelected={setSelected}
                        workExamplePhoto={workExamplePhoto}
                        setWorkExamplePhoto={setWorkExamplePhoto}
                    />
                    <CategoryOfServices
                        title="همه"
                        isOpenBottomPopUp={isOpenBottomPopUp}
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        isOpenFullPopUp={isOpenFullPopUp}
                        handleOpenFullPopUp={handleOpenFullPopUp}
                        setCategoryID={setCategoryID}
                        categoryID={categoryID}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryName={setCategoryName}
                        basicServiceData={basicServiceData}
                        setBasicServiceData={setBasicServiceData}
                        specialListTeamMembersMain={specialListTeamMembersMain}
                        setSpecialListTeamMembersMain={
                            setSpecialListTeamMembersMain
                        }
                        pricingOptionData={pricingOptionData}
                        setPricingOptionData={setPricingOptionData}
                        menuOptions={menuOptions}
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        selected={selected}
                        setSelected={setSelected}
                        workExamplePhoto={workExamplePhoto}
                        setWorkExamplePhoto={setWorkExamplePhoto}
                        emptyService={emptyService}
                    />
                </div>
            </div>
        </>
    )
}

export default ServicesDashboard
