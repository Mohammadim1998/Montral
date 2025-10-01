import React, { useContext, useState } from 'react'
import Image from 'next/image'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

//COMPONENTS
import Rating from '../../DetailSalon/Rating/Rating'
import Button from '../../DetailSalon/Shared/Button/Button'
//PNGS
import Manager from '../../../../images/clientImages/PNGImages/image.png'
import Map from '../../../../images/clientImages/PNGImages/map.png'
//SVGS
import TimeSVG from '../../../../images/clientImages/SVGImages/TimeSVG'
import LocationSVG from '../../../../images/clientImages/SVGImages/LocationSVG'
import messages2SVG from '../../../../images/clientImages/SVGImages/messages2SVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'

const SalonInfoSidebar = ({ handleOpenSalonInfoMobile }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const score = 3
    const lng = FrontLang('client')
    const daysOfWeek = [
        { title: 'شنبه', workingHours: '10 تا 21' },
        { title: 'یکشنبه', workingHours: '10 تا 21' },
        { title: 'دوشنبه', workingHours: '10 تا 21' },
        { title: 'سه‌شنبه', workingHours: '10 تا 21' },
        { title: 'چهارشنبه', workingHours: '10 تا 21' },
        { title: 'پنجشنبه', workingHours: 'تعطیل' },
    ]

    const [isOpenDropDownDays, setIsOpenDropDownDays] = useState(false)
    const handleOpenDropDownDays = () => {
        setIsOpenDropDownDays((prev) => !prev)
    }
    return (
        <div className="bg-[#FEFEFE] rounded-[12px] p-6 md:p-4 2xl:p-6 w-full h-fit border-[2px] border-[#E8E8E8]">
            {isMobile && (
                <div
                    onClick={handleOpenSalonInfoMobile}
                    className="cursor-pointer border-[2px] border-[#E2E2E2] w-[55px] mx-auto mb-4"
                ></div>
            )}

            <div className="flex items-center justify-between mt-1 mb-8 h-[40px]">
                <div className="flex items-center gap-2 md:gap-1 xl:gap-2">
                    <Image
                        src={Manager}
                        alt="manager"
                        width={50}
                        height={50}
                        className="rounded-full"
                    />
                    <p className="text-[14px] md:text-[12px] lg:text-[12px] xl:text-[14px] text-[#292D32] font-medium">
                        مدیریت لیلا سعیدی
                    </p>
                </div>
                <Rating score={score} />
            </div>
            <div className="flex items-center justify-between mb-8">
                <p className="md:text-[12px] lg:text-[14px] xl:text-[18px] text-[#292D32]">
                    مجموع نظرات
                </p>
                <div className="flex gap-2 md:gap-1 xl:gap-2 items-center text-[14px] md:text-[10px] xl:text-[16px]">
                    <messages2SVG width="18" height="18" fill="#867AFD" />
                    <span className="text-[#4E4E4E]">235 نظر</span>
                </div>
            </div>
            <div className="relative w-full">
                <div className="absolute right-2 top-2.5">
                    <TimeSVG width="20" height="20" />
                </div>

                <div className="text-[#4E4E4E] text-[18px] md:text-[10px] xl:text-[18px] bg-[#F3F4F6] w-full h-10 px-3 pr-9 rounded-[10px] mb-2 flex items-center justify-between">
                    <p className="">جمعه</p>
                    <div className="text-[#867AFD] flex items-center gap-2 text-[18px] md:text-[12px] xl:text-[18px]">
                        <span className="text-[18px] md:text-[10px] xl:text-[18px] ">
                            {' '}
                            بسته است
                        </span>
                        <div
                            onClick={handleOpenDropDownDays}
                            className="cursor-pointer"
                        >
                            <ArrowBottomSVG
                                width="15"
                                height="15"
                                style={{
                                    transform: isOpenDropDownDays
                                        ? 'rotate(180deg)'
                                        : 'rotate(0deg)',
                                    transition: 'transform 0.3s ease',
                                }}
                            />
                        </div>
                    </div>
                </div>
                {isOpenDropDownDays && (
                    <ul className="text-[#4E4E4E] bg-[#F3F4F6] w-full p-[12px] rounded-[10px] text-[18px] md:text-[10px] xl:text-[16px]">
                        {daysOfWeek.map((item, index) => (
                            <li
                                key={index}
                                className="w-full h-[28px] mt-1 flex items-center justify-between"
                            >
                                <span>{item.title}</span>
                                <span
                                    className={`${item.workingHours === 'تعطیل' ? 'text-[#867AFD]' : ''}`}
                                >
                                    {item.workingHours}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <div className="flex-col items-center my-8 w-full">
                <div className="flex items-start w-full ">
                    <div className="w-[30px]">
                        <LocationSVG width="18" height="18" className="" />
                    </div>
                    <p className="text-[#4E4E4E] text-[18px] md:text-[10px] xl:text-[16px]">
                        کرج، بلوار مطهری، نرسیده به فلکه اول گوهردشت، برج
                        پارمیدا، طبقه 8 ، واحد 
                    </p>
                </div>
                <div className="w-full my-4 hidden md:block">
                    <Image
                        src={Map}
                        alt="Map"
                        width={300}
                        height={200}
                        className="w-full"
                    />
                </div>
            </div>
            <Button
                text={lng('reserveSalon')}
                className="bg-primary w-full text-white text-[18px] md:text-[10px] xl:text-[16px]"
            />
        </div>
    )
}

export default SalonInfoSidebar
