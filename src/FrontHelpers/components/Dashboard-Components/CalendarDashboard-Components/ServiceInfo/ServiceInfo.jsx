import React from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const ServiceInfo = ({
    selectedService,
    handleOpenSelectService,
    isServicesSection,
    isMobile,
}) => {
    const lng = FrontLang('dashboard')
    return (
        <div>
            {selectedService.map((item, index) => (
                <div
                    key={index}
                    onClick={isServicesSection ? handleOpenSelectService : null}
                    className={`${isMobile ? 'my-2' : 'my-5'} w-full h-[100] cursor-pointer bg-transparent rounded-[10px] border border-r-[7px] border-primary p-3 flex-col items-center text-[10px]`}
                >
                    <p className="font-bold text-[12px]">{item.name}</p>
                    <p>
                        {item.Price[0].time.value} {lng('hour')}
                    </p>
                    <p>
                        {item.Price[0].value} {lng('thousandTomans')}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default ServiceInfo
