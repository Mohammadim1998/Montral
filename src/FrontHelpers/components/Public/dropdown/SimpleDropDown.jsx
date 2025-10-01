import React, { useState, useRef, useEffect } from 'react'

const SimpleDropDown = ({
    options = [],
    onSelect,
    inputClassName = '',
    menuClassName = '',
    itemHoverClassName = 'hover:bg-gray-100',
    placeholder = 'Select...',
    ArrowIcon = null,
    customeItem,
    selected,
    setSelected,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const handleSelect = (option) => {
        setSelected(option)
        setIsOpen(false)
        if (onSelect) onSelect(option)
    }

    return (
        <div ref={dropdownRef} className="relative w-52">
            {/* controller */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between w-full px-3 py-2 border border-gray-300 rounded-md cursor-pointer 
          focus:outline-none focus:ring-2 focus:ring-blue-400 ${inputClassName}`}
            >
                <span
                    className={`${selected ? 'text-gray-900' : 'text-gray-400'} w-full max-w-full truncate overflow-hidden`}
                >
                    {selected ? selected.label : placeholder}
                </span>
                <div className={`w-fit`}>{ArrowIcon && ArrowIcon}</div>
            </div>
            {/* menu options */}
            {isOpen && (
                <ul
                    className={`absolute z-10 mt-1 w-full bg-white border border-gray-200 
            rounded-md shadow-md max-h-48 overflow-y-auto ${menuClassName}`}
                >
                    {options.map((option) => (
                        <li
                            key={option.value}
                            onClick={() => handleSelect(option)}
                            className={`px-3 py-2 cursor-pointer transition ${itemHoverClassName}`}
                        >
                            {option.label}
                        </li>
                    ))}
                    {customeItem && (
                        <div className="mt-4 w-[85%] mx-auto !text-[#222E44] !text-[16px] border-t py-2 border-[#D0E0F5]">
                            {customeItem}
                        </div>
                    )}
                </ul>
            )}
        </div>
    )
}

export default SimpleDropDown
