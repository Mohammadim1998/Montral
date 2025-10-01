import React, { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

//PNGS
import ArtlandImg from '../../../../images/clientImages/PNGImages/Artland.png'
import nailImg from '../../../../images/clientImages/PNGImages/nail.png'
//SVGS
import TimeSVG from '../../../../images/clientImages/SVGImages/TimeSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import Button from '../Shared/Button/Button'
import Image from 'next/image'

const Reservation = () => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
  return (
    <div>
            <div className="flex items-center gap-2 mt-20 mb-8">
                <div className="w-[10px] h-[10px] bg-primary rounded-full"></div>

                <p className="text-[#242424] leading-6 font-medium text-[20px]">
                     رزرواسیون
                </p>
            </div>
         <ul className="w-full my-10">
                    {isMobile ? (
                        <>
                        <li className="bg-[#FEFEFE] rounded-[12px] h-[260px] p-5 my-6 w-full border-[1px] border-[#E8E8E8]">
                            <div className="flex w-full items-center h-[50%] gap-6 ">
                                <div className="h-full">
                                    <Image
                                        src={nailImg}
                                        alt="nailImg"
                                        width={140}
                                        height={100}
                                        className="rounded-[10px]"
                                    />
                                </div>
                                <div className="h-full">
                                    <p className="h-[50%]">کاشت ناخن</p>

                                    <span className="h-[50%] block ">
                                        30 دقیقه
                                    </span>
                                </div>
                            </div>
                            <div className="w-full my-4">
                               
                                <p>
                                    برای مشاهده نمونه کار بر روی عکس کلیک کنید
                                </p>
                            </div>
                            <div className="w-full">
                                <div className="flex items-center justify-between w-full">
                                    <span className="block">16000 تومان</span>
                                    <Button
                                        text="انتخاب"
                                        className={`border-primary border rounded-[10px] p-2 text-primary w-[108px] cursor-pointer`}
                                    />
                                </div>
                            </div>
                        </li>
                        <li className="bg-[#FEFEFE] rounded-[12px] h-[260px] p-5 my-6 w-full border-[1px] border-[#E8E8E8]">
                            <div className="flex w-full items-center h-[50%] gap-6 ">
                                <div className="h-full">
                                    <Image
                                        src={nailImg}
                                        alt="nailImg"
                                        width={140}
                                        height={100}
                                        className="rounded-[10px]"
                                    />
                                </div>
                                <div className="h-full">
                                    <p className="h-[50%]">کاشت ناخن</p>

                                    <span className="h-[50%] block ">
                                        30 دقیقه
                                    </span>
                                </div>
                            </div>
                            <div className="w-full my-4">
                               
                                <p>
                                    برای مشاهده نمونه کار بر روی عکس کلیک کنید
                                </p>
                            </div>
                            <div className="w-full">
                                <div className="flex items-center justify-between w-full">
                                    <span className="block">16000 تومان</span>
                                    <Button
                                        text="انتخاب"
                                        className={`border-primary border rounded-[10px] p-2 text-primary w-[108px] cursor-pointer`}
                                    />
                                </div>
                            </div>
                        </li></>
                    ) : (
                      <>
                        <li className="bg-[#FEFEFE] rounded-[12px] p-4 my-6 w-full flex items-center h-[200px] border-[1px] border-[#E8E8E8]">
                            <div className="flex gap-[40px] w-[20%] h-full">
                                <Image
                                    src={nailImg}
                                    alt="nailImg"
                                    width={200}
                                    height={100}
                                />
                            </div>
                            <div className="w-[80%] h-full">
                                <div className="flex items-center justify-between w-full h-[30%]">
                                    <p>کاشت ناخن</p>

                                    <span className="block">16000 تومان</span>
                                </div>
                                <div className="h-[30%] w-full">
                                    <div className="flex gap-2">
                                        <TimeSVG width="20" height="20" />
                                        <span>30 دقیقه</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between h-[30%]">
                                    <p>
                                        برای مشاهده نمونه کار بر روی عکس کلیک
                                        کنید
                                    </p>
                                    <Button
                                        text="انتخاب"
                                        className={`border-primary border rounded-[10px] p-2 text-primary w-[108px]`}
                                    />
                                </div>
                            </div>
                        </li>
                        <li className="bg-[#FEFEFE] rounded-[12px] p-4 my-6 w-full flex items-center h-[200px] border-[1px] border-[#E8E8E8]">
                            <div className="flex gap-[40px] w-[20%] h-full">
                                <Image
                                    src={nailImg}
                                    alt="nailImg"
                                    width={200}
                                    height={100}
                                />
                            </div>
                            <div className="w-[80%] h-full">
                                <div className="flex items-center justify-between w-full h-[30%]">
                                    <p>کاشت ناخن</p>

                                    <span className="block">16000 تومان</span>
                                </div>
                                <div className="h-[30%] w-full">
                                    <div className="flex gap-2">
                                        <TimeSVG width="20" height="20" />
                                        <span>30 دقیقه</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between h-[30%]">
                                    <p>
                                        برای مشاهده نمونه کار بر روی عکس کلیک
                                        کنید
                                    </p>
                                    <Button
                                        text="انتخاب"
                                        className={`border-primary border rounded-[10px] p-2 text-primary w-[108px]`}
                                    />
                                </div>
                            </div>
                        </li>
                        <li className="bg-[#FEFEFE] rounded-[12px] p-4 my-6 w-full flex items-center h-[200px] border-[1px] border-[#E8E8E8]">
                            <div className="flex gap-[40px] w-[20%] h-full">
                                <Image
                                    src={nailImg}
                                    alt="nailImg"
                                    width={200}
                                    height={100}
                                />
                            </div>
                            <div className="w-[80%] h-full">
                                <div className="flex items-center justify-between w-full h-[30%]">
                                    <p>کاشت ناخن</p>

                                    <span className="block">16000 تومان</span>
                                </div>
                                <div className="h-[30%] w-full">
                                    <div className="flex gap-2">
                                        <TimeSVG width="20" height="20" />
                                        <span>30 دقیقه</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between h-[30%]">
                                    <p>
                                        برای مشاهده نمونه کار بر روی عکس کلیک
                                        کنید
                                    </p>
                                    <Button
                                        text="انتخاب"
                                        className={`border-primary border rounded-[10px] p-2 text-primary w-[108px]`}
                                    />
                                </div>
                            </div>
                        </li></>
                        
                    )}
                </ul>
    </div>
  )
}

export default Reservation