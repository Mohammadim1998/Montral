import React, { useState } from 'react'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'

const BottomPopUpChildServices = ({
    isMobile,
    item,
    menuListDataSmallMenu,
    handleSelectAction,
}) => {
    const [isOpenSmallMenu, setIsOpenSmallMenu] = useState(false)
    const handleOpenSmallMenu = () => {
        setIsOpenSmallMenu((prev) => !prev)
    }
    return (
        <div>
            <div onClick={handleOpenSmallMenu} className="flex justify-end p-5">
                <CloseCircle width="20" height="20" stroke="#222E44" />
            </div>
            <ul className="">
                {menuListDataSmallMenu?.map((i) => (
                    <li
                        key={i.ID}
                        id={i.ID}
                        onClick={(e) => handleSelectAction(e, i, item._id)}
                        className="text-[20px] w-[95%] h-[45px] mx-3 mt-1 hover:bg-primaryLess rounded-[5px] px-1 flex items-center gap-5"
                    >
                        <div className="py-1">{i.imageSrc}</div>
                        <span >{i.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default BottomPopUpChildServices
