import { useContext, useEffect, useState } from 'react'
import SmallMenuWrapper from '../../../../../Public/SmallMenuWrapper/SmallMenuWrapper'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../../../images/dashboardImages/ArrowTopSVG'
import PosibilitiesMenuCheck from '../PosibilitiesMenuCheck/PosibilitiesMenuCheck'
import FullScreenPopUp from '../../../../../Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../../../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import BottomPopUp from '../../../../../Public/BottomPopUp/BottomPopUp'
import PersonnelSchedule from '../../../PersonnelSchedule/PersonnelSchedule'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import PopUpAddVacationTimeChild from '../../../PopUpAddVacationTimeChild/PopUpAddVacationTimeChild'
import PopUpAddVacationTime from '../../../PopUpAddVacationTime/PopUpAddVacationTime'

const CheckMenuBar = ({
    FeatureMenuData,
    handleSelectItemMenu,
    selectedPerssonel,
    handleOpenPopUp,
    setIsOpenPopUp,
    handleSelectedPerssonel,
}) => {
    const {
        isMobile,
        selectMenuItem,
        setSidebarMobileZIndex,
        isOpen,
        setIsOpen,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [isOpenMenuPossibilities, setIsOpenMenuPossibilities] =
        useState(false)
    const [isOpenOptions, setIsOpenOptions] = useState(false)
    const [imageError, setImageError] = useState({})

    const handleOpenMenuPossibilities = () => {
        setIsOpenMenuPossibilities((prev) => !prev)
    }
    const [selectedPossibilitiesItem, setSelectedPossibilitiesItem] =
        useState('')
    const handleSelectedPossibilitiesItem = (title) => {
        setSelectedPossibilitiesItem(title)
        if (!isOpen) setIsOpen(true)
    }
    const handleCloseOptionPopUp = () => {
        setIsOpenOptions((prev) => !prev)
    }
    useEffect(() => {
        if (isOpenOptions) setSidebarMobileZIndex('-z-10')
        else setSidebarMobileZIndex('')
    }, [isOpenOptions])
    return (
        <>
            {isOpenMenuPossibilities && (
                <div
                    onClick={(e) => {
                        if (isOpenMenuPossibilities)
                            handleOpenMenuPossibilities()
                    }}
                    className={`${isOpenMenuPossibilities ? 'OverlayMori !z-[70]' : ''}`}
                ></div>
            )}
            <div
                onClick={handleCloseOptionPopUp}
                className={isOpenOptions ? 'OverlayMori !z-[70]' : ''}
            ></div>
            <div className={` ${isMobile ? '' : ''}`}>
                <div
                    className={`flex flex-col-reverse xl:flex-row items-center justify-center gap-5 w-full ${isMobile ? 'justify-between px-2' : ''}`}
                >
                    <div className="w-full flex flex-col">
                        <div className="text-center xl:text-left xl:pl-3 text-[#292D32] text-[22px] my-3">
                            {selectedPerssonel.FullName}
                        </div>
                        <div
                            onClick={handleOpenMenuPossibilities}
                            className={`w-[141px] md:w-full lg:w-[141px] h-[36px] flex gap-4 items-center justify-center cursor-pointer self-center bg-[#F8F8F8] rounded-[10px] text-darkGray relative ${isOpenMenuPossibilities ? '!z-[99999]' : ''}`}
                        >
                            <span>{lng('possibilities')}</span>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    transition: 'transform 0.3s ease',
                                    transform: `rotate(${isOpenMenuPossibilities ? '0deg' : '180deg'})`,
                                }}
                            >
                                <ArrowTopSVG width="12" height="12" />
                            </div>

                            {isOpenMenuPossibilities && (
                                <div>
                                    <PosibilitiesMenuCheck
                                        handleSelectedPossibilitiesItem={
                                            handleSelectedPossibilitiesItem
                                        }
                                        isOpenMenuPossibilities={
                                            isOpenMenuPossibilities
                                        }
                                        setIsOpenMenuPossibilities={
                                            setIsOpenMenuPossibilities
                                        }
                                        handleOpenMenuPossibilities={
                                            handleOpenMenuPossibilities
                                        }
                                        setIsOpenPopUp={setIsOpenPopUp}
                                        handleSelectedPerssonel={
                                            handleSelectedPerssonel
                                        }
                                        selectedPerssonel={selectedPerssonel}
                                        handleCloseOptionPopUp={
                                            handleCloseOptionPopUp
                                        }
                                    />
                                </div>
                            )}
                        </div>
                        {selectedPossibilitiesItem === lng('edit') ? (
                            <FullScreenPopUp>
                                <PopUpNewMembershipWrapper
                                    selectedPerssonel={selectedPerssonel}
                                    title={lng('profileEdit')}
                                    isEditPersonnel
                                    handleOpenPopUp={handleOpenPopUp}
                                    handleClosePopUp={
                                        handleSelectedPossibilitiesItem
                                    }
                                />
                            </FullScreenPopUp>
                        ) : null}
                        {selectedPossibilitiesItem === lng('vacationTime') &&
                        isOpenOptions ? (
                            <PopUpAddVacationTime
                                handleClosePopUp={handleCloseOptionPopUp}
                            >
                                <PopUpAddVacationTimeChild
                                    handleClosePopUp={handleCloseOptionPopUp}
                                    handleCloseFullPopUp={handleOpenPopUp}
                                />
                            </PopUpAddVacationTime>
                        ) : null}
                    </div>
                    <div className="min-w-[60px] max-h-[60px] rounded-full overflow-hidden">
                        {selectedPerssonel.ProfilePicUrl &&
                        !imageError[selectedPerssonel._id] ? (
                            <img
                                className="w-full h-full rounded-full border-primary border-[1px] object-cover"
                                src={selectedPerssonel.ProfilePicUrl}
                                onError={() =>
                                    setImageError((prev) => ({
                                        ...prev,
                                        [selectedPerssonel._id]: true,
                                    }))
                                }
                            />
                        ) : (
                            <ImageProfile className="!w-[50px]" />
                        )}
                    </div>
                </div>
                <div className="mt-4 w-[90%] mx-auto border-dashed border-[#DCDCDC] border-4 scale-y-[20%]"></div>
                <ul className="sideBar flex px-2 w-full flex-col items-center justify-center">
                    {FeatureMenuData.map((item) => (
                        <li
                            onClick={() => handleSelectItemMenu(item.ID)}
                            key={item.ID}
                            className={`mt-5 flex items-center text-center cursor-pointer  ${isMobile ? 'w-[70%] flex-row mx-2' : 'w-full flex-col justify-center '}`}
                        >
                            <p
                                className={`bg-[#F6F6F6] ${selectMenuItem === item.ID && '!bg-[#F5F2FF] border-[#5D5FEF] border-[1px]'} text-center flex items-center justify-center px-2 w-full h-[52px] rounded-[5px] text-[#292D32] font-medium`}
                            >
                                {item.title}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default CheckMenuBar
