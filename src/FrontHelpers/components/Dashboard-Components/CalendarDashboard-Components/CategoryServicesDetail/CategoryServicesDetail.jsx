import { useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import PersonnelSVG from '../../../../images/dashboardImages/PersonnelSVG'
import SpecialistDropdown from '../../SpecialistDropdown/SpecialistDropdown'
import TrashSVG from '@src/FrontHelpers/images/dashboardImages/TrashSVG'
import EditSVG from '@src/FrontHelpers/images/dashboardImages/EditSVG'

const CategoryServicesDetail = ({
    setIsEditID,
    setIsEditActive,
    categoriesData,
    servicesData,
    handleSelectService,
    selectedService,
    setSelectedService,
    specialists,
    openServiceId,
    handleSelectedSpecialist,
    onNext,
}) => {
    const filteredServiceDataForEachCategory = servicesData?.filter(
        (service) => service?.category?.name === categoriesData?.name
    )
    console.log({ filteredServiceDataForEachCategory, servicesData })
    const lng = FrontLang('dashboard')
    const [hovered, setHovered] = useState(false)
    return filteredServiceDataForEachCategory?.map((item) => (
        <div
            className={`border-primary border-[1px] border-r-[10px]  rounded-[10px] mt-4`}
            key={item._id}
            onClick={() => handleSelectService(item)}
        >
            <div
                className={`p-2 flex hover:bg-[#E7EFFA] transition-colors duration-200 flex-col justify-between rounded-[10px]  items-center even:bg-mainWhite odd:bg-secondary`}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <div className="w-full flex justify-between items-center xl:p-2 m-1 rounded-[10px]">
                    <div className="flex flex-col w-full">
                        <p className="text-[14px] xl:text-[18px] text-darkGray">
                            {item.name}
                        </p>
                        <div className="flex items-center gap-2">
                            <p className="text-[12px] whitespace-nowrap text-[#8C8C8C]">
                                {item.Price[0].time.value} {lng('minute')}
                            </p>
                            <p className="text-[12px] whitespace-nowrap text-[#8C8C8C]">
                                {item?.ServiceEmployers[0]?.specialistName ??
                                    ''}
                            </p>
                        </div>
                    </div>

                    <div className="relative h-8 w-[120px] shrink-0">
                        <div
                            className={`absolute inset-0 flex items-center justify-end gap-1
                                    transition-transform duration-200 ease-out
                                    ${
                                        hovered
                                            ? 'opacity-100 translate-x-0'
                                            : 'opacity-0 translate-x-3 pointer-events-none'
                                    }
      `}
                            style={{ transitionProperty: 'transform, opacity' }}
                        >
                            <div
                                className="w-8 h-8 flex justify-center items-center cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedService(item)
                                    setIsEditActive(true)
                                }}
                            >
                                {/* <img src="/icon/edit-2.svg" alt="" /> */}
                                <EditSVG stroke="#004096" width={24} />
                            </div>
                            <div className="w-8 h-8 mb-[2px] flex justify-center items-center cursor-pointer">
                                <TrashSVG stroke="#004096" width={24} />
                            </div>
                        </div>

                        <div
                            className={`absolute inset-0 flex items-center justify-end
                                transition-opacity duration-150
                                ${hovered ? 'opacity-0 pointer-events-none' : 'opacity-100'}
      `}
                        >
                            <p className="text-[11px] xl:text-[13px] text-[#8C8C8C] truncate">
                                {new Intl.NumberFormat('fa-IR').format(
                                    item.Price[0].value
                                )}{' '}
                                {lng('Toman')}
                            </p>
                        </div>
                    </div>
                </div>
                <SpecialistDropdown
                    specialists={specialists}
                    handleSelectedSpecialist={handleSelectedSpecialist}
                    onNext={onNext}
                    lng={lng}
                    selectedService={selectedService}
                    isOpen={openServiceId === item._id}
                />
            </div>
        </div>
    ))
}

export default CategoryServicesDetail
