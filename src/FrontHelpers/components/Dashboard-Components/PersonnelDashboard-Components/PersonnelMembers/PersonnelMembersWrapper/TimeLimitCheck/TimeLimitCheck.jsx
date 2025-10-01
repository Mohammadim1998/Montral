import React, { useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'

const TimeLimitCheck = ({ selected, setSelected, addOption, setAddOption }) => {
    const lng = FrontLang('dashboard')
    const [isOpenSmallMenu, setIsOpenSmallMenu] = useState(false)

    return (
        <ul
            className={`flex`}
        >
            {addOption.map((item, i) => (
                <li
                    key={i}
                    onClick={() => {
                        if (item.title !== selected) {
                            setSelected(item.title)
                            setIsOpenSmallMenu(!isOpenSmallMenu)
                        }
                    }}
                    className={`w-full mb-3 ml-2 rounded-[10px] px-5 py-0.5 ${item.title === selected ? 'bg-primary text-white':'bg-[#F6F6F6] text-[#292929]'}`}
                >
                    <span className="text-[12px] cursor-pointer">
                        {item.title}
                    </span>
                </li>
            ))}
        </ul>
    
    )
}

export default TimeLimitCheck
