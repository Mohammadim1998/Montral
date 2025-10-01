import { useContext, useEffect, useState } from 'react'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import PopUpPersonnelSchedule from '../../PersonnelDashboard-Components/PopUpPersonnelSchedule/PopUpPersonnelSchedule'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import PopUpPersonnelScheduleChild from '../../PersonnelDashboard-Components/PopUpPersonnelScheduleChild/PopUpPersonnelScheduleChild'
import PopUpAddVacationTime from '../../PersonnelDashboard-Components/PopUpAddVacationTime/PopUpAddVacationTime'
import PopUpAddVacationTimeChild from '../../PersonnelDashboard-Components/PopUpAddVacationTimeChild/PopUpAddVacationTimeChild'

import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CalandarSmall from '../../../../images/dashboardImages/CalandarSmall'
import CalendarRemove from '../../../../images/dashboardImages/CalendarRemove'
import UserAdd from '../../../../images/dashboardImages/UserAdd'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const AddButtonPersonnelSchedule = ({
    selected,
    setSelected,
    handleOpenPopUp,
    handleRemoveSelectedOption,
}) => {
    const { isMobile, isOpen, setIsOpen, setSidebarMobileZIndex } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [isOpenOptions, setIsOpenOptions] = useState(false)
    const [isPersonnel, setIsPersonnel] = useState(false)
    const [addOption, setAddOption] = useState([
        {
            ID: 'leave',
            title: lng('leave'),
            imageSrc: <CalandarSmall width="20" height="20" stroke="#004096" />,
        },
        {
            ID: 'newPersonnel',
            title: lng('newPersonnel'),
            imageSrc: <UserAdd width="20" height="20" stroke="#004096" />,
        },
        {
            ID: 'closureOfTheBarberShop',
            title: lng('closureOfTheBarberShop'),
            imageSrc: (
                <CalendarRemove width="20" height="20" stroke="#004096" />
            ),
        },
    ])
    const handleCloseOptionPopUp = () => {
        setIsOpenOptions((prev) => !prev)
    }

    const personnelPageHandler = (flag) => {
        setIsPersonnel((prev) => !prev)
        flag ? handleRemoveSelectedOption() : undefined
    }

    const addOptionHandler = (item) => {
        if (item.ID == 'newPersonnel') {
            setSelected(item.title)
            personnelPageHandler()
        } else {
            handleCloseOptionPopUp()
            setSelected(item.title)
            handleOpenPopUp()
        }
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        if (isOpen || isOpenOptions) setSidebarMobileZIndex('-z-10')
        else if (!isOpen || !isOpenOptions) setSidebarMobileZIndex('')
    }, [isOpen, isOpenOptions])

    return (
        <>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={isOpen ? 'OverlayMori !z-[70]' : ''}
            ></div>
            <div
                onClick={handleCloseOptionPopUp}
                className={isOpenOptions ? 'OverlayMori !z-[70]' : ''}
            ></div>
            <div
                className={`flex flex-col items-center justify-center h-[42px] rounded-xl relative w-[150px] md:w-[180px] ${isMobile ? 'w-full border border-primary bg-white mt-6 mb-4' : 'bg-white'} ${isPersonnel ? '!z-0' : isOpen ? '!z-[70]' : '!z-[40]'}`}
            >
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-center gap-2 md:gap-0 md:justify-between rounded-xl py-2 text-primary md:text-[#292D32] px-4 md:px-6"
                >
                    {lng('add')}
                    <div>
                        {isOpen ? (
                            <ArrowBottomSVG
                                width="15"
                                height="15"
                                className={`rotate-180 ${isMobile ? '[&>*]:fill-primary' : '[&>*]:fill-[#292D32]'}`}
                            />
                        ) : (
                            <ArrowBottomSVG
                                width="15"
                                height="15"
                                className={isMobile ? '[&>*]:fill-primary' : '[&>*]:fill-[#292D32]'}
                            />
                        )}
                    </div>
                </button>
                {isOpen && (
                    <ul
                        className={`bg-mainWhite absolute w-[150px] md:w-full h-[120px] z-50 top-12 p-2 rounded-lg text-[13px]`}
                    >
                        {addOption.map((item, i) => (
                            <li
                                key={i}
                                onClick={() => addOptionHandler(item)}
                                className="w-full my-[6px] hover:bg-[#EEEAFF] rounded-[10px] px-2 py-1 text-center md:text-right cursor-pointer whitespace-nowrap"
                            >
                                <span className="text-[13px] text-[#575757]">
                                    {item.title}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            {isOpenOptions && selected === lng('leave') ? (
                <PopUpAddVacationTime handleClosePopUp={handleCloseOptionPopUp}>
                    <PopUpAddVacationTimeChild
                        handleClosePopUp={handleCloseOptionPopUp}
                    />
                </PopUpAddVacationTime>
            ) : null}
            {selected === lng('newPersonnel') ? (
                <FullScreenPopUp>
                    <PopUpNewMembershipWrapper
                        handleClosePopUp={() => personnelPageHandler(true)}
                        handleOpenPopUp={() => personnelPageHandler(true)}
                        title={lng('addNewMember')}
                    />
                </FullScreenPopUp>
            ) : null}
            {isOpenOptions && selected === lng('closureOfTheBarberShop') ? (
                <PopUpPersonnelSchedule
                    handleClosePopUp={handleCloseOptionPopUp}
                >
                    <PopUpPersonnelScheduleChild
                        handleClosePopUp={handleCloseOptionPopUp}
                    />
                </PopUpPersonnelSchedule>
            ) : null}
        </>
    )
}

export default AddButtonPersonnelSchedule
