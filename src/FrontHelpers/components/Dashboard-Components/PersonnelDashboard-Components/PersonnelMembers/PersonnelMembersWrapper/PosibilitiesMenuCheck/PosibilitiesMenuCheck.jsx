import { useContext } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'

const PosibilitiesMenuCheck = ({
    handleSelectedPossibilitiesItem,
    isOpenMenuPossibilities,
    handleOpenMenuPossibilities,
    setIsOpenPopUp,
    handleSelectedPerssonel,
    selectedPerssonel,
    handleCloseOptionPopUp,
    isClient
}) => {
    const {
        isMobile,
        setSelectedItemSide,
        setDefaultSubItem,
        setIsOpen,
        isOpen,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const possibilitiesData = isClient ? [
        { id: 'SetUpReservation', title: lng('SetUpReservation') },
        { id: 'blockCustomer', title: lng('blockCustomer') },
    ] : [
        { id: 'edit', title: lng('edit') },
        { id: 'schedule', title: lng('schedule') },
        { id: 'vacationTime', title: lng('vacationTime') },
    ]

    const possibilitiesHandler = (title) => {
        handleSelectedPossibilitiesItem(title)
        if (title === lng('edit')) {
            handleSelectedPerssonel(selectedPerssonel)
            setIsOpenPopUp(true)
        }
        if (title === lng('vacationTime')) {
            handleCloseOptionPopUp()
        }
        if (title === lng('schedule')) {
            setSelectedItemSide('schedule')
            setDefaultSubItem('schedule')
            setIsOpen(!isOpen)
        }
    }
    return (
        <>
            {/* {isOpenMenuPossibilities && (
                <div
                    onClick={(e) => {
                        if (isOpenMenuPossibilities)
                            handleOpenMenuPossibilities()
                    }}
                    className={`${isOpenMenuPossibilities ? 'OverlayMori !z-[70]' : ''}`}
                ></div>
            )} */}
            <div className=" text-darkGray">
                {isMobile ? (
                    <div className="w-full h-[1px] bg-midSlate"></div>
                ) : (
                    ''
                )}
                <ul
                    className={`bg-[#FEFEFE] absolute ${isOpenMenuPossibilities ? '!z-[9999]' : ''} top-[37px] left-0 w-[140px] rounded-[10px] ${isClient ? "border border-[#E6E6E6] mt-1" : ""}`}
                >
                    {possibilitiesData.map((item) => (
                        <li
                            key={item.id}
                            onClick={() => possibilitiesHandler(item.title)}
                            className={`m-[10px] p-1 rounded-lg text-[14px] text-[#575757] hover:bg-[#EEEAFF] text-center ${isClient ? "" : "md:text-right"}`}
                        >
                            {item.title}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default PosibilitiesMenuCheck
