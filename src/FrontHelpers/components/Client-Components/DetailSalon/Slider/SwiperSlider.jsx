'use client'

import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'

import ArtlandImg from '../../../../images/clientImages/PNGImages/woman-hairdresser.png'
const images = [ArtlandImg, ArtlandImg]

const SwiperSlider = () => {
    return (
        <div className="w-full h-[300px] lg:h-[400px] xl:h-[500px] rounded-[15px] relative">
            <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation={{
                    nextEl: '.custom-next',
                    prevEl: '.custom-prev',
                }}
                loop={true}
                className="w-full"
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index} className='rounded-[15px]'>
                        <Image
                            src={img}
                            alt={`Slide ${index + 1}`}
                            className="w-full h-[300px] lg:h-[400px] xl:h-[500px] rounded-[15px]"
                            width={300}
                            height={300}
                        />
                    </SwiperSlide>
                ))}
                
                {/* Custom Navigation Buttons */}
                <div className="custom-next absolute top-1/2 right-4 z-10 -translate-y-1/2 bg-[#00000042] p-2 rounded-full cursor-pointer hover:bg-white/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fdfdfd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                    </svg>
                </div>
                <div className="custom-prev absolute top-1/2 left-4 z-10 -translate-y-1/2 bg-[#00000042] p-2 rounded-full cursor-pointer hover:bg-white/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fdfdfd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </div>
            </Swiper>
        </div>
    )
}

export default SwiperSlider