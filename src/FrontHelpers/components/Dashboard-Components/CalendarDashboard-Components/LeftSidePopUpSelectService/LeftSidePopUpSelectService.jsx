import React, { useEffect, useState } from 'react'
// import './LeftSidePopUpSelectService.css'
import ArrowRightCircleSVG from '../../../../images/dashboardImages/ArrowRightCircleSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import ArrowLeftIconSVG from '../../../../images/dashboardImages/ArrowLeftIconSVG'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonServicesAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import CategoryServicesDetail from '../CategoryServicesDetail/CategoryServicesDetail'
import Loading from '../../../Public/Loading/Loading'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'

const LeftSidePopUpSelectService = ({
    handleOpenSelectService,
    handleSelectService,
    mainState,
    isMobile,
    handleOpenPopUp,
}) => {
    const lng = FrontLang('dashboard')

    const [searchQuery, setSearchQuery] = useState('')
    const [selectedHairServices, setSelectedHairServices] = useState(false)

    const handleOpenCategoryServices = (id) => {
        if (selectedHairServices === id) {
            setSelectedHairServices(false)
        } else {
            setSelectedHairServices(id)
        }
    }

    const filteredBySearchCategories = mainState?.Categories.filter(
        (category) => category.name.includes(searchQuery)
    )
    if (!filteredBySearchCategories) return <Loading />

    return (
        <div>
            <div className="p-4 mx-auto w-full relative flex flex-col items-center">
                <div className="flex items-center w-full justify-start">
                    <div
                        className={`flex justify-between ${isMobile ? 'w-full' : 'w-[57%]'}`}
                    >
                        <div className="flex items-center w-full justify-between">
                            <div
                                onClick={handleOpenSelectService}
                                className="cursor-pointer"
                            >
                                <ArrowRightCircleSVG
                                    width="35"
                                    height="35"
                                    stroke="#004096"
                                />
                            </div>
                            <p className="font-bold mb-3 text-center h-[28px] text-darkGray text-[18px] leading-[37px]">
                                {lng('selectService')}
                            </p>
                        </div>
                    </div>
                    <div
                        className="cursor-pointer w-[50%] flex justify-end "
                        onClick={() => {
                            handleOpenPopUp()
                        }}
                    >
                        <CloseCircle width="35" height="35" stroke="#004096" />
                    </div>
                </div>
                <div className="w-full h-[40px] border bg-transparent border-grayLight rounded-[10px] my-8 flex items-center gap-5 px-4 mx-4">
                    <SearchIconSVG width="24" height="24" className="stroke-[#575757] cursor-pointer" />
                    <input
                        className="bg-transparent "
                        type="text"
                        placeholder={lng('searchWithServiceName')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="w-full overflow-y-auto h-[400px]">
                    <ul className="w-full ">
                        {filteredBySearchCategories?.map((item, index) => (
                            <div className="" key={item._id}>
                                <li
                                    onClick={() =>
                                        handleOpenCategoryServices(item._id)
                                    }
                                    className={`${
                                        selectedHairServices === item._id
                                            ? 'border-none border-0'
                                            : ''
                                    }w-full cursor-pointer h-[50px] flex justify-between items-center bg-lightIndigo px-4 rounded-[10px] mt-5 text-primary`}
                                >
                                    <p>{item.name}</p>
                                    <div className="w-[25px] h-[25px] rounded-[5px] bg-primary flex justify-center items-center">
                                        <ArrowLeftIconSVG
                                            className="w-4 h-4"
                                            fill="#d0e0f5 "
                                        />
                                    </div>
                                </li>
                                {selectedHairServices === item._id ? (
                                    <CategoryServicesDetail
                                        handleSelectService={
                                            handleSelectService
                                        }
                                        categoriesData={item}
                                        servicesData={mainState}
                                    />
                                ) : null}
                            </div>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default LeftSidePopUpSelectService
