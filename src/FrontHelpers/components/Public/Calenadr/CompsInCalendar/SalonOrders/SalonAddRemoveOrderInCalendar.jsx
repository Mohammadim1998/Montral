import LeftSidePopUpBlockingTime from '@src/FrontHelpers/components/Dashboard-Components/CalendarDashboard-Components/CalendarDashboard/LeftSidePopUpBlockingTime/LeftSidePopUpBlockingTime'
import LeftSidePopUpNewTurn from '@src/FrontHelpers/components/Dashboard-Components/CalendarDashboard-Components/LeftSidePopUpNewTurn/LeftSidePopUpNewTurn'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import React from 'react'
import LeftSidePopUp from '../../../LeftSidePopUp/LeftSidePopUp'
import { useSelector } from 'react-redux'

const SalonAddRemoveOrderInCalendar = ({
    isOpenPopUp,
    handleOpenPopUp,
    setSelectedTimeStamp,
    calendarTimeStamp,
    selected,
}) => {
    const lng = FrontLang('dashboard')

    const onSelectingDate = useSelector(
        (state) => state.SalonUserPanelReducer.onSelectingDate
    )

    // console.log('toyi',{
    //     isOpenPopUp,
    //     calendarTimeStamp,
    //     selected,
    //     onSelectingDate,
    // })

    return (
        <div>
            {isOpenPopUp &&
                onSelectingDate &&
                calendarTimeStamp &&
                selected === lng('newTurn') && (
                    <LeftSidePopUp
                        handleOpenPopUp={handleOpenPopUp}
                        isMulti={true}
                    >
                        <LeftSidePopUpNewTurn
                            setSelectedTimeStamp={setSelectedTimeStamp}
                            calendarTimeStamp={calendarTimeStamp}
                            handleOpenPopUp={handleOpenPopUp}
                        />
                    </LeftSidePopUp>
                )}
            {isOpenPopUp &&
                onSelectingDate &&
                calendarTimeStamp &&
                selected === lng('blockingTimeRegistration') && (
                    <LeftSidePopUp
                        handleOpenPopUp={handleOpenPopUp}
                        isMulti={true}
                    >
                        <LeftSidePopUpBlockingTime
                            handleOpenPopUp={handleOpenPopUp}
                        />
                    </LeftSidePopUp>
                )}
        </div>
    )
}

export default SalonAddRemoveOrderInCalendar
