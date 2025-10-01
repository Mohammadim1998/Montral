import React from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import EditSVG from '../../../../images/dashboardImages/EditSVG'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'

const DateShow = ({
    setSelectedTimeStamp,
    selectedCustomer,
    selectedService,
    edit,
    calendarTimeStamp,
    isMobile,
}) => {
    const lng = FrontLang('dashboard')
    return (
        <div
            className={`${
                selectedCustomer && selectedService && edit ? '' : 'my-4'
            } w-full flex justify-between items-center`}
        >
            <div className="flex items-center">
                <MultiDatePicker
                    setTime={setSelectedTimeStamp}
                    onlyInput
                    // withBorder
                    withArrow
                    isNewReservation
                    width={'w-[200px]'}
                />
                <ArrowBottomSVG width="18" height="18" />
            </div>

            <EditSVG width="18" height="18" />
        </div>
    )
}

export default DateShow
