import React, { useState } from 'react'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'

const DropDown = ({
    items,
    buttonText,
    onItemSelect,
    className,
    buttonClass,
    width,
}) => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleDropdown = () => {
        setIsOpen(!isOpen)
    }

    return (
        <div className={`relative ${className}`} style={{ width }}>
            <button
                className={`flex items-center justify-between gap-2 p-1 px-[8px] h-[48px] ${isOpen ? 'rounded-t-[20px]' : 'rounded-[20px]'} ${buttonClass}`}
                onClick={toggleDropdown}
                style={{ width }}
            >
                <p className="truncate text-left" style={{ width: '100%' }}>
                    {buttonText}
                </p>
                <div>
                    <ArrowBottomSVG
                        width="15"
                        height="15"
                        stroke="#fff"
                        style={{
                            transform: isOpen
                                ? 'rotate(180deg)'
                                : 'rotate(0deg)',
                            transition: 'transform 0.3s ease',
                        }}
                    />
                </div>
            </button>
            {isOpen && (
                <div
                    className="absolute top-[50px] right-0 bg-white shadow-md rounded-b-[20px] z-10 px-[8px]"
                    style={{ width }}
                >
                    <ul className="py-2">
                        {items.map((item, index) => (
                            <li
                                key={index}
                                onClick={() => {
                                    // onItemSelect(item)
                                    setIsOpen(false)
                                }}
                                className="px-1 py-0.5 hover:bg-primaryLess cursor-pointer rounded-[5px]"
                            >
                                {item.value}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default DropDown
