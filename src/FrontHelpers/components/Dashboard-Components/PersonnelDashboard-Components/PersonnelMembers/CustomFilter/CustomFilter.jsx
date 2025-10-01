import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import ArrowTopSVG from '../../../../../images/dashboardImages/ArrowTopSVG'
import ArrowBottomSVG from '../../../../../images/dashboardImages/ArrowBottomSVG'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

const CustomFilter = ({ setSearchQuery }) => {
    const {
        isMobile,
        setFilterStatus,
        selectedCustomFilter,
        setSelectedCustomFilter,
    } = useContext(BusinessDashboard)

    const lng = FrontLang('dashboard')
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const filterOptions = [
        { id: 'all', title: lng('AllTeamMembers') },
        { id: 'active', title: lng('active') },
        { id: 'archive', title: lng('archive') },
        { id: 'alphabet', title: lng('alphabet') },
        { id: 'MaximumScore', title: lng('MaximumScore') },
        { id: 'LowestScore', title: lng('LowestScore') },
    ]

    const toggleMenu = () => setIsMenuOpen((prev) => !prev)

    const handleOptionSelect = (option) => {
        setFilterStatus(option.id)
        setSelectedCustomFilter(option.title)
        setSearchQuery('')
        setIsMenuOpen(false)
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.operation-dropdown')) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div
            className={`bg-[#F8F8F8] relative operation-dropdown flex flex-col items-center justify-center w-[170px] max-md:w-[140px] h-[42px] rounded-[10px]`}
        >
            <button
                onClick={toggleMenu}
                className="text-[#292D32] text-[10px] md:text-[13px] bg-transparent w-full flex justify-between items-center gap-1 rounded-[20px] px-2 py-1"
            >
                {selectedCustomFilter || lng('customFilter')}
                <span
                    className={`transform transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : 'rotate-0'}`}
                >
                    <ArrowBottomSVG
                        width="15"
                        height="15"
                        className="[&>*]:!fill-[#292D32]"
                    />
                </span>
            </button>
            {isMenuOpen && (
                <ul className="bg-[#FEFEFE] flex flex-col py-3 px-2 gap-2 [&>li]:p-1.5 [&>li:hover]:bg-[#F5F5F5] [&>li]:cursor-pointer [&>li]:rounded-md rounded-lg absolute z-[70] w-full top-[52px] p-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                    {filterOptions.map((option) => (
                        <li
                            key={option.id}
                            onClick={() => handleOptionSelect(option)}
                            className="w-full text-[#575757] text-[10px] md:text-[14px] text-center md:text-right"
                        >
                            {option.title}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default CustomFilter
