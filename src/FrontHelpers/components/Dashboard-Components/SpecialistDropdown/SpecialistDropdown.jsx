import ArrowBottomSVG from '@src/FrontHelpers/images/dashboardImages/ArrowBottomSVG'
import PersonnelSVG from '@src/FrontHelpers/images/dashboardImages/PersonnelSVG'
import { useState } from 'react'

const SpecialistDropdown = ({
    specialists,
    lng,
    selectedSpecialistId,
    handleSelectedSpecialist,
    onNext,
    selectedService,
    isOpen,
}) => {
    // const [isOpen, setIsOpen] = useState(false)

    // const toggleDropdown = () => setIsOpen((prev) => !prev)

    return (
        <div className="w-full bg-[#F5F9FF] text-primary rounded-[8px] border border-[#D5E3F3] overflow-hidden">
            <div
                // onClick={toggleDropdown}
                className="flex justify-between items-center p-2 cursor-pointer select-none"
            >
                <div className="flex items-center gap-1 text-[12px] font-medium">
                    <PersonnelSVG width={20} height={20} stroke="#004096" />
                    {lng('selectSpecialist')}
                </div>
                <ArrowBottomSVG
                    width={12}
                    height={12}
                    className={`transition-transform duration-200 [&>path]:fill-[#004096] ${isOpen ? 'rotate-180' : ''}`}
                />
            </div>

            {isOpen && (
                <div className="flex flex-col gap-1 p-2 pt-0 text-sm">
                  {specialists.map((item) => (
    <label
        key={item._id}
        className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[#E6F0FF] cursor-pointer w-full"
        onClick={() => {
            handleSelectedSpecialist(item, selectedService._id)
            onNext()
        }}
    >
        <input
            type="radio"
            name="specialist"
            checked={selectedSpecialistId === item._id} // این برای کنترل انتخاب
            onChange={() => {}}
            className="accent-[#004096]"
        />
        <span className="text-[13px] text-[#004096]">
            {item.FullName}
        </span>
    </label>
))}
                </div>
            )}
        </div>
    )
}

export default SpecialistDropdown
