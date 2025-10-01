import React from 'react'
import Image from 'next/image'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { useContext } from 'react'
//SWIPER
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import './SwiperSlider.css'
import personel from '../../../../images/clientImages/PNGImages/personel.png'
import RightSVG from '../../../../images/clientImages/SVGImages/RightSVG'
import LeftSVG from '../../../../images/clientImages/SVGImages/LeftSVG'
import Rating from '../Rating/Rating'

const Location = () => {
    const lng = FrontLang('client')
    const { isMobile } = useContext(BusinessDashboard)
    const salons = [
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },
        {
            name: 'زهرا ابراهیمی',
            rate: '4',
            role: 'آرایشگر',
        },

    ]
    return (
        <div className="my-6">
            <div className="flex items-center gap-2 mb-12">
                <div className="w-[10px] h-[10px] bg-primary rounded-full"></div>

                <p className="text-[#242424] leading-6 font-medium text-[20px]">
                    پرسنل سالن
                </p>
            </div>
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
                    className="w-full relative"
                >
                    {salons.map((item, index) => (
                        <SwiperSlide key={index} className="!w-auto relative mt-10">
                            <div className="flex flex-col relative !z-0 pb-5 border border-[#E8E8E8] rounded-2xl min-h-fit min-w-[212px] 2xl:min-w-[250px]">
                                <div className="absolute left-1/2 -translate-x-1/2 -top-10 !z-[100] ">
                                    <Image
                                        src={personel}
                                        alt={`Slide ${index + 1}`}
                                        height={70}
                                        width={70}
                                       className=""
                                    />
                                </div>
                                <div className="px-5 pt-6">
                                    <div className="flex items-center justify-center my-5">
                                        <h2 className="text-[18px] text-[#242424]">
                                            {item.name}
                                        </h2>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-[13px] text-[#7B808C]">
                                            {item.role}
                                        </h4>
                                        <Rating score={4} />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Location
