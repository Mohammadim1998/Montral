import React from 'react'
import DatePicker from 'react-multi-date-picker'
import TimePicker from 'react-multi-date-picker/plugins/time_picker'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'

const HourAndMinPicker = ({ setTime, customClass }) => {
    const ChangeValueHandler = (e) => {
        const body = {
            hour: e.hour,
            min: e.minute,
        }

        const stringCallBack = e.hour + ':' + e.minute

        console.log(stringCallBack)

        setTime(stringCallBack)
    }

    return (
        <div className={`HourAndMinPicker ${customClass ? customClass : ''}  `}>
            <DatePicker
                disableDayPicker
                format="HH:mm"
                plugins={[<TimePicker hideSeconds />]}
                onChange={ChangeValueHandler}
                time
                placeholder="00:00"
            />
        </div>
    )
}

export default HourAndMinPicker
