import React from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'

const SelectService = ({ handleOpenSelectService, isMobile }) => {
    const lng = FrontLang('dashboard')
    return (
        <div
            onClick={handleOpenSelectService}
            className={`w-full cursor-pointer flex justify-between items-center  border-grayLight  ${isMobile ? 'rounded-[5px] p-1 border-[1px] my-4 h-[35px]' : 'rounded-[10px] p-3 border-[2px] my-8 h-[50px]'}`}
        >
            <p
                className={`text-darkGray px-5 font-normal ${isMobile ? 'text-[12px]' : 'text-[15px]'}`}
            >
                {lng('selectService')}
            </p>
            {isMobile ? (
                <ArrowLeftNavSVG width="20" heght="20" />
            ) : (
                <ArrowLeftNavSVG width="25" heght="25" />
            )}
        </div>
    )
}

export default SelectService
