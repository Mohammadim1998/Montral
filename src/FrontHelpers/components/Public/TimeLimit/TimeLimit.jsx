import React, { useContext, useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../images/dashboardImages/ArrowBottomSVG'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const TimeLimit = ({ toolbar, ViewCalendar }) => {
    const lng = FrontLang('dashboard')
    const { isMobile, userRole, userAccess } = useContext(BusinessDashboard)
    const [view, setView] = useState(ViewCalendar)
    const [isOpen, setIsOpen] = useState(false)

    const options = [
        { id: 'day', label: lng('daily') },
        { id: 'threeDays', label: lng('threeDay') },
        { id: 'week', label: lng('sevenDay') },
    ]

    const handleSelect = (id) => {
        setView(id)
        toolbar.onView(id)
        setIsOpen(false)
    }

    const liClassHandler = (ID) => {
        let base = 'cursor-pointer w-[50px] text-center'
        if (view === ID) base += ' text-darkGray'
        return base
    }

    return isMobile ? (
        <div className="relative w-[90px]">
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`bg-white flex items-center gap-2 justify-center py-1
                    ${isOpen ? 'rounded-t-[20px]' : 'rounded-[20px]'}
                    w-full h-[40px] text-[12px] px-[6px] border border-[#C3CAD9]`}
            >
                <p className="truncate text-[#222E44]">
                    {options.find((opt) => opt.id === view)?.label ||
                        lng('daily')}
                </p>
                <ArrowBottomSVG
                    width="15"
                    height="15"
                    style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                    }}
                />
            </button>

            {isOpen && (
                <ul className="absolute top-[42px] right-0 bg-white shadow-md rounded-b-[20px] w-full z-10 px-[8px] text-[12px] py-2">
                    {options.map((opt) => (
                        <li
                            key={opt.id}
                            onClick={() => handleSelect(opt.id)}
                            className={`px-1 py-1 hover:bg-primaryLess cursor-pointer rounded-[10px] ${
                                view === opt.id
                                    ? 'text-darkGray font-medium'
                                    : ''
                            }`}
                        >
                            {opt.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    ) : (
        <ul
            className={`text-mainSlate text-[12px] bg-mainWhite ${
                userRole === 'owner' ||
                (userRole === 'specialist' && userAccess === 'fullAccess')
                    ? 'w-[30%]'
                    : 'w-[44%]'
            } flex justify-center items-center px-1 h-[48px] rounded-[20px]`}
        >
            <li
                onClick={() => handleSelect('day')}
                className={liClassHandler('day')}
            >
                {lng('daily')}
            </li>
            <li
                onClick={() => handleSelect('threeDays')}
                className={liClassHandler('threeDays')}
            >
                {lng('threeDay')}
            </li>
            <li
                onClick={() => handleSelect('week')}
                className={liClassHandler('week')}
            >
                {lng('sevenDay')}
            </li>
        </ul>
    )
}

export default TimeLimit
