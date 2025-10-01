'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

import SalonImage from '../../../../images/clientImages/PNGImages/SalonImage.png'
import StarFillSVG from '../../../../images/clientImages/SVGImages/StarFillSVG'
import './SwiperSlider.css'
import LeftSVG from '../../../../images/clientImages/SVGImages/LeftSVG'
import RightSVG from '../../../../images/clientImages/SVGImages/RightSVG'

const Slider = ({ name }) => {
    const lng = FrontLang('client')

    const salons = [
        {
            name: 'سالن زیبایی آرامش',
            rate: '4.7',
            address: 'تهران , خیابان مطهری | مو',
        },
        {
            name: 'سالن زیبایی آرامش',
            rate: '4.7',
            address: 'تهران , خیابان مطهری | مو',
        },
        {
            name: 'سالن زیبایی آرامش',
            rate: '4.7',
            address: 'تهران , خیابان مطهری | مو',
        },
        {
            name: 'سالن زیبایی آرامش',
            rate: '4.7',
            address: 'تهران , خیابان مطهری | مو',
        },
        {
            name: 'سالن زیبایی آرامش',
            rate: '4.7',
            address: 'تهران , خیابان مطهری | مو',
        },
    ]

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
                {salons.map((item, index) => (
                    <SwiperSlide key={index} className="!w-auto">
                        <div
                            className="flex flex-col pb-5 border border-[#E8E8E8] rounded-2xl min-w-[250px] md:min-w-[300px] lg:min-w-[350px] xl:min-w-[390px] 2xl:min-w-[430px]"
                            style={{ borderRadius: '100% 100% 64px 64px' }}
                        >
                            <Image
                                src={SalonImage}
                                alt={`Slide ${index + 1}`}
                                className="w-full rounded-[20px]"
                                height={195}
                            />
                            <div className="px-5">
                                <div className="flex items-center justify-between my-5">
                                    <h2 className="text-[18px] text-[#242424]">
                                        {item.name}
                                    </h2>
                                    <h5 className="flex items-center gap-2 bg-[#F3F4F6] rounded p-1">
                                        {item.rate}
                                        <StarFillSVG
                                            width="16"
                                            height="16"
                                            fill="#004096"
                                        />
                                    </h5>
                                </div>
                                <h4 className="text-[13px] text-[#7B808C]">
                                    {item.address}
                                </h4>
                                <div className="flex items-center justify-center h-10 text-white bg-primary rounded-xl text-[14px] mt-8 cursor-pointer">
                                    {lng('moreInfo')}
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default Slider
