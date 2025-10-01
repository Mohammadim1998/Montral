import React, { useContext, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import TimeLimitCheck from '../TimeLimitCheck/TimeLimitCheck'
import Sale from '../Sale/Sale'
import ReportCheck from '../ReportCheck/ReportCheck'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'

const PerformanceReview = () => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [selected, setSelected] = useState('روزانه')

    const [addOption, setAddOption] = useState([
        {
            ID: 'daily',
            title: lng('daily'),
        },
        {
            ID: 'weekly',
            title: lng('weekly'),
        },
    ])
    return (
        <div className="min-w-full h-screen flex flex-col">
            <div className="flex justify-between h-[50px] items-center flex-shrink-0 px-5">
                <TimeLimitCheck
                    selected={selected}
                    setSelected={setSelected}
                    addOption={addOption}
                    setAddOption={setAddOption}
                />
                <p className="text-[16px] text-darkGray ">{lng('Toman')}</p>
            </div>
            <div className="overflow-y-auto px-5">
                <Sale selected={selected} />
                <ReportCheck />
            </div>
        </div>
    )
}

export default PerformanceReview
