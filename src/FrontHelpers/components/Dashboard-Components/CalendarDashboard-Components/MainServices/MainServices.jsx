import React, { useContext, useState } from 'react'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
// svg & images
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
// context
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
// components
import EditSection from './editSection'
import CategoryServicesDetail from '../CategoryServicesDetail/CategoryServicesDetail'

const MainServices = ({
    reservationData,
    setReservationData,
    selectedService,
    setSelectedService,
    handleSelectedSpecialist,
    onNext,
}) => {
    const lng = FrontLang('dashboard')
    const { finalData } = useContext(BusinessDashboard)
    const [searchQuery, setSearchQuery] = useState('')
    const [openServiceId, setOpenServiceId] = useState(null)
    const [selectedHairServices, setSelectedHairServices] = useState(false)

    const filteredBySearchServices = finalData[0]?.Services?.filter((service) =>
        service.name.includes(searchQuery)
    )
    const specialists = finalData[0]?.Specialists
    const handleOpenCategoryServices = (id) => {
        if (selectedHairServices === id) {
            setSelectedHairServices(false)
        } else {
            setSelectedHairServices(id)
        }
    }

    const handleSelectService = (item) => {
        if (openServiceId === item._id) {
            setOpenServiceId(null)
            setSelectedService(null)
            return
        } else {
            setOpenServiceId(item._id)
        }

        setSelectedService(item)

        setReservationData({
            ...reservationData,
            services: [...reservationData.services, item],
        })
    }

    const [isEditActive, setIsEditActive] = useState(false)
    const [isEditID, setIsEditID] = useState('')

    return (
        <>
            {isEditActive ? (
                <div className="w-full">
                    <EditSection
                        service={selectedService}
                        setIsEditActive={setIsEditActive}
                    />
                </div>
            ) : (
                <div className="flex flex-col justify-center w-full mx-auto">
                    <div className="flex flex-col mt-8 gap-4">
                        <h2 className="md:text-[14px] lg:text-[16px] xl:text-[18px] text-darkGray max-md:hidden">
                            {lng('selectService')}
                        </h2>
                        <div className="w-full h-[56px] border-2 bg-transparent border-grayLight pr-4 rounded-[10px] flex items-center gap-2 px-1 lg:px-2 overflow-hidden">
                            <div>
                                <SearchIconSVG
                                    width="24"
                                    height="24"
                                    className="stroke-[#575757] cursor-pointer"
                                />
                            </div>
                            <input
                                className="bg-transparent h-full placeholder:text-[15px]"
                                type="text"
                                placeholder={lng('searchWithServiceName')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="w-full overflow-x-hidden overflow-y-auto">
                        <ul className="w-full">
                            {finalData[0]?.Categories?.map((item, index) => (
                                <div key={item._id}>
                                    <li
                                        onClick={() =>
                                            handleOpenCategoryServices(item._id)
                                        }
                                        className={`${
                                            selectedHairServices === item._id
                                                ? 'border-none border-0'
                                                : ''
                                        }w-full h-[50px] flex items-center gap-2 text-[14px] xl:text-[18px] mt-5 text-primary`}
                                    >
                                        <p className="text-[14px] xl:text-[18px]">
                                            {item.name}
                                        </p>
                                        <div className="flex justify-center items-center text-primary bg-lightIndigo rounded-full w-4 h-4 p-1 text-[11px]">
                                            {finalData[0]?.Categories?.length}
                                        </div>
                                    </li>
                                    <CategoryServicesDetail
                                        setIsEditID={setIsEditID}
                                        setIsEditActive={setIsEditActive}
                                        selectedService={selectedService}
                                        setSelectedService={setSelectedService}
                                        handleSelectService={
                                            handleSelectService
                                        }
                                        categoriesData={item}
                                        servicesData={filteredBySearchServices}
                                        openServiceId={openServiceId}
                                        specialists={specialists}
                                        handleSelectedSpecialist={
                                            handleSelectedSpecialist
                                        }
                                        onNext={onNext}
                                    />
                                </div>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    )
}

export default MainServices
