import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../../../FrontHelpers/Funcs/Langs/FrontLang'
import CalandarSmall from '../../../../../../images/dashboardImages/CalandarSmall'
import ActivitySVG from '../../../../../../images/dashboardImages/ActivitySVG'
import LeftSidePopUp from '../../../../LeftSidePopUp/LeftSidePopUp'
import LeftSidePopUpNewTurn from '../../../../../Dashboard-Components/CalendarDashboard-Components/LeftSidePopUpNewTurn/LeftSidePopUpNewTurn'
import LeftSidePopUpCanceledAppointment from '../../../../../Dashboard-Components/CalendarDashboard-Components/LeftSidePopUpCanceledAppointment/LeftSidePopUpCanceledAppointment'
import PopUpCancel from '../../../../../Dashboard-Components/CalendarDashboard-Components/PopUpCancel/PopUpCancel'
import CalendarSettings from '../../../../../Dashboard-Components/CalendarDashboard-Components/CalendarSettings/CalendarSettings'
import LeftSidePopUpNewCustomer from '../../../../../Dashboard-Components/CalendarDashboard-Components/LeftSidePopUpNewCustomer/LeftSidePopUpNewCustomer'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import LeftSidePopUpBlockingTime from '@src/FrontHelpers/components/Dashboard-Components/CalendarDashboard-Components/CalendarDashboard/LeftSidePopUpBlockingTime/LeftSidePopUpBlockingTime'

const CustomTimeSlotTooltip = ({
    setOnClick,
    formattedDateTime,
    handleRemoveSelected,
    setSelectedTimeStamp,
    select,
    setWhichPopUpShow,
    slotDate,
    calendarTimeStamp,
    handleOpenPopUpSideBar,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
    const [addOption, setAddOption] = useState([
        {
            ID: 'newTurn',
            title: lng('newTurn'),
            imageSrc: <CalandarSmall width="22" height="22" stroke="#292D32" />,
        },
        {
            ID: 'blockingTimeRegistration',
            title: lng('blockingTimeRegistration'),
            imageSrc: <ActivitySVG width="32" height="32" />,
        },
        // {
        //     ID: 'settings',
        //     title: lng('settings'),
        // },
    ])
    const [isOpenPopUp, setIsOpenPopUp] = useState(false)
    const [NewCustomerToggle, setNewCustomerToggle] = useState(false)

    const handleOpenNewCustomerPopUp = () => {
        setNewCustomerToggle((prev) => !prev)
    }

    const handleOpenPopUp = () => {
        setIsOpenPopUp((prev) => !prev)
    }
    const [selectedItem, setSelectedItem] = useState('')
    const handleSelectedItem = (Title) => {
        handleOpenPopUpSideBar()
        setSelectedItem(Title)
        setIsOpenPopUp((prev) => !prev)
        if (setSelectedTimeStamp)
            setSelectedTimeStamp(new Date(slotDate).getTime() / 1000)
    }

    return (
        <React.Fragment>
            <div
                onClick={(e) => setOnClick(null)}
                className="OverlayMori opacity-0"
            ></div>

            <div
                className={`!z-[120] bg-mainWhite drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] flex flex-col justify-center rounded-[20px] absolute  ${isMobile ? 'mt-[36px] right-[20%] min-w-[150px] max-w-[190px] max-h-[150px]' : 'mt-[18px] right-[60%] min-w-[200px] max-w-[250px] max-h-[191px] '}`}
            >
                <div
                    className={`bg-primary w-full ${isMobile ? 'h-[30px] text-[12px]' : 'text-[16px] h-[40px]'} flex items-center justify-center text-mainWhite rounded-tr-[2px] rounded-tl-[20px]`}
                >
                    {formattedDateTime}
                </div>

                <ul>
                    {addOption.map((item) => (
                        <li
                            key={item.ID}
                            onClick={() => handleSelectedItem(item.title)}
                            className={`flex items-center cursor-pointer ${isMobile ? 'text-[10px] px-1 pt-1' : 'text-[12px] px-3 pt-2'}`}
                        >
                            <div className="w-6 h-6 flex items-center justify-center">
                                {item.imageSrc}
                            </div>
                            <span
                                className={` ${isMobile ? 'px-1' : 'px-2 pb-1'}`}
                            >
                                {item.title}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            {isOpenPopUp && selectedItem === lng('newTurn') && (
                <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                    <LeftSidePopUpNewTurn
                        handleOpenNewCustomerPopUp={handleOpenNewCustomerPopUp}
                        handleOpenPopUp={handleOpenPopUp}
                        calendarTimeStamp={calendarTimeStamp}
                    />
                </LeftSidePopUp>
            )}
            {isOpenPopUp &&
                selectedItem === lng('blockingTimeRegistration') && (
                    <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                        <LeftSidePopUpBlockingTime
                            handleOpenPopUp={handleOpenPopUp}
                        />
                    </LeftSidePopUp>
                )}
            {/* {isOpenPopUp && selectedItem === lng('settings') ? (
                <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                    <CalendarSettings handleOpenPopUp={handleOpenPopUp} />
                </LeftSidePopUp>
            ) : null} */}
            {NewCustomerToggle && (
                <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                    <LeftSidePopUpNewCustomer
                        handleNewCustomer={handleOpenNewCustomerPopUp}
                    />
                </LeftSidePopUp>
            )}
        </React.Fragment>
    )
}

export default CustomTimeSlotTooltip
