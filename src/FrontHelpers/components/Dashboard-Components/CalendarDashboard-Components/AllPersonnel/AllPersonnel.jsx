import React, { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import './AllPersonnel.css'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const AllPersonnel = ({
    selectedDropFilterItem,
    setSelectedDropFilterItem,
    isOpenAllPersonnel,
    setIsOpenAllPersonnel,
    setIsOpenBranches,
    setIsOpenAddButton,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile, finalData } = useContext(BusinessDashboard)
    const exemplaryPersonnelName = finalData[0]?.Specialists?.find(
        (spc) => !spc.status
    )?.FullName

    const [personnels, setPersonnels] = useState([
        {
            title: lng('allPersonnel'),
            key: 'allPersonnel',
        },
        {
            title: lng('reservedPersonnel'),
            key: 'reservedPersonnel',
        },
        {
            title: `${exemplaryPersonnelName || ''} ${lng('exemplaryPersonnel')} `,
            key: 'exemplaryPersonnel',
        },
    ])
    const handleBtn = () => {
        setIsOpenAllPersonnel((prev) => !prev)
        setIsOpenBranches(false)
        setIsOpenAddButton(false)
    }
    console.log({ selectedDropFilterItem, setSelectedDropFilterItem })
    return (
        <div className="relative">
            <button
                onClick={handleBtn}
                className={`bg-white flex items-center justify-between p-1 
        ${isOpenAllPersonnel ? 'rounded-t-[20px]' : 'rounded-[20px]'} ${isMobile ? 'border-[1px] border-[#C3CAD9] w-[94px] h-[40px] px-[6px]' : 'w-[124px] h-[48px] px-[8px]'}`}
            >
                <p>
                    {selectedDropFilterItem
                        ? lng(selectedDropFilterItem)
                        : lng('allPersonnel')}
                </p>
                <ArrowBottomSVG
                    width="15"
                    height="15"
                    className="[&>*]:!fill-primaryLess"
                    style={{
                        transform: isOpenAllPersonnel
                            ? 'rotate(180deg)'
                            : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                    }}
                />
            </button>
            {isOpenAllPersonnel && (
                <div
                    className={`absolute top-[46px] right-0 bg-white shadow-md rounded-b-[20px] w-full min-h-fit z-10 ${isMobile ? '' : 'px-[8px]'} text-[12px]`}
                >
                    <ul className="py-2">
                        {personnels.map((item, i) => (
                            <li
                                key={i}
                                onClick={() => {
                                    if (item.title !== selectedDropFilterItem) {
                                        setSelectedDropFilterItem(item.key)
                                        console.log(item.title, 'titleee')
                                        setIsOpenAllPersonnel(
                                            !isOpenAllPersonnel
                                        )
                                    }
                                }}
                                className={`px-2 py-1 hover:bg-primaryLess cursor-pointer rounded-[10px] ${isMobile ? 'text-[10px]' : ''}`}
                            >
                                {item.title}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default AllPersonnel
