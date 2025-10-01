import React, { useState } from 'react'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const PopUpCategoryChildEdit = ({
    categoryFormData,
    setCategoryFromData,
    isMobile,
}) => {
    const lng = FrontLang('dashboard')
    const [query, setQuery] = useState('')

    const handleChange = (event) => {
        const value = event.target.value
        setQuery(value)
    }
    const arrayT = [{ ...categoryFormData }]
    return (
        <div>
            <div className="flex w-[90%] px-3 h-[36px] gap-5 items-center mx-auto border-[1px] border-darkGrayLess rounded-[10px] bg-grayless mt-8">
                <SearchIconSVG width="20" height="20" className="stroke-[#575757] cursor-pointer" />
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    placeholder={lng('categorySearch')}
                    className=" rounded-[10px] w-full h-full bg-transparent"
                />
            </div>
            <div className="w-full h-[1px] bg-darkGrayLess my-5"></div>

            <div className="flex  items-center gap-5 px-5 ">
                <div className="w-[15px] h-[15px] bg-primary rounded-full"></div>
                <p className="text-primary font-semibold">
                    {lng('hairServices')}
                </p>
            </div>
            <div className="w-[95%] mx-auto h-[1px] bg-darkGrayLess my-5"></div>
            <div className="flex  items-center gap-5 px-5">
                <div className="w-[15px] h-[15px] bg-primary rounded-full"></div>
                <p className="text-primary font-semibold">
                    {lng('hairServices')}
                </p>
            </div>
            <div className="w-[95%] mx-auto h-[1px] bg-darkGrayLess my-5"></div>
            <div className="flex  items-center gap-5 px-5">
                <div className="w-[15px] h-[15px] bg-primary rounded-full"></div>
                <p className="text-primary font-semibold">
                    {lng('hairServices')}
                </p>
            </div>
            <div className="w-[95%] mx-auto h-[1px] bg-darkGrayLess my-5"></div>
        </div>
    )
}

export default PopUpCategoryChildEdit
