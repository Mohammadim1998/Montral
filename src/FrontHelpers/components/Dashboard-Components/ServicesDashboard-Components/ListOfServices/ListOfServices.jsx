import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import NewAdditionSmallMenu from '../../ServicesDashboard-Components/NewAdditionSmallMenu/NewAdditionSmallMenu'
import OutputSmallMenu from '../../SystemDesign/SmallSelectMenu/OutputSmallMenu'
import BottomPopUp from '../../../Public/BottomPopUp/BottomPopUp'
import PopUpChildNewServiceMobile from '../../ServicesDashboard-Components/PopUpChildNewServiceMobile/PopUpChildNewServiceMobile'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const ListOfServices = ({
    isOpenBottomPopUp,
    handleOpenBottomPopUp,
    handleOpenFullPopUp,
    isOpenFullPopUp,
    sendServiceDataHandler,
    categoryName,
    setCategoryName,
    setCategoryID,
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
    workExamplePhoto,
    setWorkExamplePhoto,
}) => {
    const { isMobile, userRole, userAccess } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <div
            className={`flex w-full justify-between items-center bg-[#EBF4FF] rounded-[10px] px-4  ${isMobile ? 'h-[52px] px-3 mt-5' : 'mt-8 h-[70px]'}`}
        >
            <h3 className="flex justify-center pr-5 text-[14px] font-medium md:text-[22px] md:font-bold">
                {lng('ListOfServices')}
            </h3>
            <div
                className={`w-1/2 flex items-center justify-end h-full ${isMobile ? 'gap-3 w-1/3' : 'gap-2 w-1/2'} `}
            >
                {(userRole === 'owner' ||
                    (userRole === 'specialist' &&
                        userAccess === 'fullAccess')) && <OutputSmallMenu />}
                {(userRole === 'owner' ||
                    (userRole === 'specialist' &&
                        userAccess === 'fullAccess')) &&
                    !isMobile && (
                        <NewAdditionSmallMenu
                            menuOptions={menuOptions}
                            selected={selected}
                            setSelected={setSelected}
                            isOpenFullPopUp={isOpenFullPopUp}
                            handleCloseFullPopUp={handleCloseFullPopUp}
                            handleOpenFullPopUp={handleOpenFullPopUp}
                            sendServiceDataHandler={sendServiceDataHandler}
                            categoryName={categoryName}
                            setCategoryName={setCategoryName}
                            setCategoryID={setCategoryID}
                            basicServiceData={basicServiceData}
                            setBasicServiceData={setBasicServiceData}
                            specialListTeamMembersMain={
                                specialListTeamMembersMain
                            }
                            setSpecialListTeamMembersMain={
                                setSpecialListTeamMembersMain
                            }
                            pricingOptionData={pricingOptionData}
                            setPricingOptionData={setPricingOptionData}
                            workExamplePhoto={workExamplePhoto}
                            setWorkExamplePhoto={setWorkExamplePhoto}
                        />
                    )}
            </div>
            {
                isMobile &&
                isOpenBottomPopUp && (
                    <BottomPopUp
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        height="145px"
                    >
                        <PopUpChildNewServiceMobile
                            handleOpenBottomPopUp={handleOpenBottomPopUp}
                            menuOptions={menuOptions}
                            selected={selected}
                            setSelected={setSelected}
                            handleCloseFullPopUp={handleCloseFullPopUp}
                            handleOpenFullPopUp={handleOpenFullPopUp}
                            sendServiceDataHandler={sendServiceDataHandler}
                            categoryName={categoryName}
                            setCategoryName={setCategoryName}
                            setCategoryID={setCategoryID}
                            basicServiceData={basicServiceData}
                            setBasicServiceData={setBasicServiceData}
                            specialListTeamMembersMain={
                                specialListTeamMembersMain
                            }
                            setSpecialListTeamMembersMain={
                                setSpecialListTeamMembersMain
                            }
                            pricingOptionData={pricingOptionData}
                            setPricingOptionData={setPricingOptionData}
                            workExamplePhoto={workExamplePhoto}
                            setWorkExamplePhoto={setWorkExamplePhoto}
                        />
                    </BottomPopUp>
                )}
        </div>
    )
}

export default ListOfServices
