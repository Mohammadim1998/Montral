import { useRef, useEffect, useState, useContext } from 'react'

import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import './SwiperSlider.css'
import RightSVG from '../../../../images/clientImages/SVGImages/RightSVG'
import LeftSVG from '../../../../images/clientImages/SVGImages/LeftSVG'

//SWIPER
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import './SwiperSlider.css'
import Image from 'next/image'

const ServicesList = ({ servicesData }) => {
    return (
        <div className="w-full relative">
            <div className={`swiper-button-next-${name}`}>
                <RightSVG />
            </div>
            <div className={`swiper-button-prev-${name}`}>
                <LeftSVG />
            </div>

            <Swiper
                modules={[Navigation]}
                spaceBetween={20}
                slidesPerView="auto"
                navigation={{
                    nextEl: `.swiper-button-next-${name}`,
                    prevEl: `.swiper-button-prev-${name}`,
                }}
                loop={true}
                className="w-full"
            >
                {servicesData.map((item, index) => (
                    <SwiperSlide key={index} className="!w-auto my-5 mx-8">
                        <div className="flex items-center justify-center text-[#969696] gap-2 border border-[#E8E8E8] rounded-[10px] w-[108px] h-[44px]">
                            <div className="">{item.icon}</div>

                            <div className="flex items-center justify-center ">
                                <h2 className="text-[18px]">
                                    {item.title}
                                </h2>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            
        </div>
    )
}

export default ServicesList
