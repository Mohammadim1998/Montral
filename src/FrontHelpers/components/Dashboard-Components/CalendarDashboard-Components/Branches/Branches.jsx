import React, { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import EditAddressBarbershopPopUp from '../../HeaderDashboard-Components/EditAddressBarbershopPopUp/EditAddressBarbershopPopUp'

const Branches = ({
    isOpenBranches,
    setIsOpenBranches,
    setIsOpenAllPersonnel,

    setIsOpenAddButton,
}) => {
    const lng = FrontLang('dashboard')
    const { finalData, isMobile, salonBranchState } =
        useContext(BusinessDashboard)
    const [selected, setSelected] = useState('')
    const [isOpenAddBranch, setIsOpenAddBranch] = useState(false)

    const handleAddBranch = () => {
        setIsOpenAddBranch((prev) => !prev)
    }

    const handleBtn = () => {
        setIsOpenBranches((prev) => !prev)
        setIsOpenAllPersonnel(false)
        setIsOpenAddButton(false)
    }

    return (
        <>
            <div className="relative">
                <button
                    onClick={handleBtn}
                    className={`bg-white flex items-center justify-between p-1 
        ${isOpenBranches ? 'rounded-t-[20px]' : 'rounded-[20px]'} ${isMobile ? 'border-[1px] border-[#C3CAD9] w-[78px] h-[40px] px-[6px]' : 'w-[100px] h-[48px] px-[8px]'}`}
                >
                    <p>{selected ? selected : lng('branches')}</p>
                    <ArrowBottomSVG
                        width="15"
                        height="15"
                        className="[&>*]:!fill-primaryLess"
                        style={{
                            transform: isOpenBranches
                                ? 'rotate(180deg)'
                                : 'rotate(0deg)',
                            transition: 'transform 0.3s ease',
                        }}
                    />

                    {/* <div>
                    {isOpenBranches ? (
                        <ArrowTopSVG width="15" height="15" />
                    ) : (
                        <ArrowBottomSVG width="15" height="15" />
                    )}
                </div> */}
                </button>
                {isOpenBranches && (
                    <div className="absolute top-[46px] right-0 bg-white shadow-md rounded-b-[20px] w-full z-10 px-[8px] text-[12px]">
                        <ul className="py-2">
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
                                className="p-1 md:p-2 md:!px-1 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] text-[10px]"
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

export default Branches
