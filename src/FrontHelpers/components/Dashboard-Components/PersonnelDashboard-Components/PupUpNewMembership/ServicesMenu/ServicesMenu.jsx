import React from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import SearchIconSVG from '../../../../../images/dashboardImages/SearchIconSVG'
const ServicesMenu = ({
    searchServices,
    setSearchServices,
    intireServicesData,
    hairServices,
    nailServices,
}) => {
    const lng = FrontLang('dashboard')



    return (
        <div className="w-[830px] h-[700px] p-5 text-darkGray bg-mainWhite rounded-[10px] border-[2px] border-darkGrayLess">
            <p className="font-semibold text-[18px] mb-2">{lng('services')}</p>
            <p>{lng('selectTheServicesThisTeamMemberProvides')}</p>
            <div className="bg-[#5D38DE1A] my-5 p-3 flex justify-between rounded-[10px] items-center">
                <div className="flex bg-mainWhite w-[300px] h-[40px] p-1 gap-4 items-center rounded-[20px] px-3">
                    <SearchIconSVG width="20" height="20" className="stroke-[#575757] cursor-pointer" />
                    <input
                        value={searchServices}
                        onChange={(e) => setSearchServices(e.target.value)}
                        className="w-full"
                        type="text"
                        placeholder={lng('searchServices')}
                    />
                </div>
                <div className="flex gap-5">
                    <button className="bg-mainWhite rounded-[20px] p-2 w-[100px] hover:bg-[#5D38DE33] text-darkGray">
                        {lng('nailServices')}
                    </button>
                    <button className="bg-mainWhite rounded-[20px] p-2 w-[100px] hover:bg-[#5D38DE33] text-darkGray">
                        {lng('hairServices')}
                    </button>
                </div>
            </div>
            <div className="flex gap-2 items-center my-2 p-3">
                <input type="checkbox" />
                <h6>{lng('allServices')}</h6>
                <span className="bg-primaryLess border-[0.5px] border-darkGray mx-2 px-1 text-[10px] rounded-full">
                    {intireServicesData.length}
                </span>
            </div>
            <div className="bg-lighterIndigo mb-5 p-3">
                <div className="flex gap-2 items-center h-[50px]">
                    <input type="checkbox" />
                    <h6>{lng('hairServices')}</h6>
                    <span className="bg-primaryLess border-[0.5px] border-darkGray mx-2 px-1 text-[10px] rounded-full">
                        {hairServices.length}
                    </span>
                </div>
                <div>
                    {hairServices.map((item) => (
                        <div className="flex h-[50px] w-full justify-between items-center border-t-[1px] border-lightPrimary">
                            <div>
                                <div className="flex items-center gap-2 h-[30px]">
                                    <input type="checkbox" />
                                    <span>{item.title}</span>
                                </div>
                                <span className="text-darkGrayLess text-[12px]">
                                    {item.periodOfTime}
                                </span>
                            </div>
                            <p>{item.price}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-lighterIndigo p-3 my-5">
                <div className="flex gap-2 items-center h-[50px]">
                    <input type="checkbox" />
                    <h6>{lng('nailServices')}</h6>
                    <span className="bg-primaryLess mx-2 border-[1px] border-darkGray px-1 text-[10px] rounded-full">
                        {nailServices.length}
                    </span>
                </div>
                <div>
                    {nailServices.map((item) => (
                        <div className="flex h-[50px] w-full justify-between items-center border-t-[1px] border-lightPrimary">
                            <div>
                                <div className="flex items-center gap-2 h-[30px]">
                                    <input type="checkbox" />
                                    <span>{item.title}</span>
                                </div>
                                <span className="text-darkGrayLess text-[12px]">
                                    {item.periodOfTime}
                                </span>
                            </div>
                            <p>{item.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ServicesMenu
