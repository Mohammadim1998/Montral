import { useState, useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import EditAddressBarbershopPopUp from '../../HeaderDashboard-Components/EditAddressBarbershopPopUp/EditAddressBarbershopPopUp'

const OutputSmallMenu = () => {
    const lng = FrontLang('dashboard')
    const { isMobile, salonBranchState, finalData } =
        useContext(BusinessDashboard)
    const [selected, setSelected] = useState('')
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)
    const [isOpenAddBranch, setIsOpenAddBranch] = useState(false)

    const handleAddBranch = () => {
        setIsOpenAddBranch((prev) => !prev)
    }

    const handleDropdownToggle = () => {
        setIsOpenAddButton((prev) => !prev)
    }

    return (
        <>
            {isOpenAddButton && (
                <div
                    onClick={handleDropdownToggle}
                    className="fixed top-0 left-0 w-full h-screen !z-[5] opacity-0"
                ></div>
            )}
            <div className="relative">
                <button
                    onClick={handleDropdownToggle}
                    className={`bg-white text-[11px] md:text-[16px] font-medium text-darkGray flex items-center justify-center gap-2 p-1 rounded-[10px] ${isMobile ? 'w-[64px] h-[32px]' : 'h-[40px] w-[120px]'} px-[8px]`}
                >
                    {selected || lng('branch')}
                    <ArrowBottomSVG
                        width="15"
                        height="15"
                        className="[&>*]:!fill-[#292D32]"
                        style={{
                            transform: isOpenAddButton
                                ? 'rotate(180deg)'
                                : 'rotate(0deg)',
                            transition: 'transform 0.3s ease',
                        }}
                    />
                </button>
                {isOpenAddButton && (
                    <div
                        className={`absolute right-0 bg-white shadow-md rounded-[10px] ${isMobile ? 'w-[80px] top-[40px] text-[11px]' : ' w-[120px] top-[44px]'} z-10 px-2`}
                    >
                        <ul className="py-2.5">
                            <li
                                className="p-1 md:p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] text-[14px]"
                                onClick={(e) => {
                                    if (item.name !== selected) {
                                        setSelected(e.currentTarget.innerHTML)
                                    }
                                }}
                            >
                                {finalData[0]?.name}
                            </li>
                            {salonBranchState?.map((item, index) => (
                                <li
                                    key={index}
                                    onClick={(e) => {
                                        if (item.name !== selected) {
                                            setSelected(
                                                e.currentTarget.innerHTML
                                            )
                                        }
                                    }}
                                    className="p-1 md:p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] text-[14px]"
                                >
                                    {finalData[0]?.name + (index + 1)}
                                </li>
                            ))}
                            <li
                                className="p-1 md:p-2 md:!px-1.5 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] text-[12px]"
                                onClick={handleAddBranch}
                            >
                                <span className="text-primary">+</span>{' '}
                                {lng('addBranch')}
                            </li>
                        </ul>
                    </div>
                )}
            </div>
            {isOpenAddBranch && (
                <FullScreenPopUp>
                    <EditAddressBarbershopPopUp
                        handleClosePopUp={handleAddBranch}
                    />
                </FullScreenPopUp>
            )}
        </>
    )
}

export default OutputSmallMenu
