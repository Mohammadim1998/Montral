import React, { useContext } from 'react'
import Rating from '../Rating/Rating'
import StarFillSVG from '../../../../images/clientImages/SVGImages/StarFillSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

import './Comments.css'

const MainCommemts = () => {
    const { isMobile } = useContext(BusinessDashboard)

    return (
        <div className="w-full md:w-[80%] flex-col gap-4 items-center md:flex">
            {' '}
            <div className="min-w-[260px] md:w-full bg-[#F3F4F6] rounded-[12px] p-8 md:p-4 lg:p-8 mb-4">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-1 md:gap-4">
                        <div className="bg-[#C6DEFF] rounded-full w-[30px] h-[30px] md:w-[48px] md:h-[48px]"></div>
                        <span className="text-[14px] md:text-[14px] lg:text-[16px] text-[#292D32] font-medium">
                            سعیده شمس
                        </span>
                    </div>
                    {isMobile ? (
                        <div className="flex gap-1">
                            <span>4</span>
                            <StarFillSVG
                                width="14"
                                height="14"
                                fill="#21DDB8"
                            />
                        </div>
                    ) : (
                        <Rating score={4} />
                    )}
                </div>
                <div></div>
                <p className="text-[#4E4E4E] text-[14px] md:text-[14px] lg:text-[16px] font-normal">
                    زیبایی ما جایی است که زیبایی طبیعی شما با حرفه‌ای‌ترین خدمات
                    و تخصص کامل می‌درخشد. از آرایش و شینیون گرفته تا خدمات
                    مراقبتی پوست و مو، هر آنچه که برای درخشش شما نیاز است را با
                    بهترین مواد و جد
                </p>
                <div className="bg-[#ECECEC] h-[1px] w-full my-4"></div>
                <div className="flex justify-between items-center w-full text-[#4E4E4E] text-[14px] mt-4">
                    <span>۱۴۰۳/۰۸/۲۶</span>
                    <span>۲۱:۳۵</span>
                </div>
            </div>
            <div className="min-w-[260px] md:w-full bg-[#F3F4F6] rounded-[12px] p-8">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-1 md:gap-4">
                        <div className="bg-[#C6DEFF] rounded-full w-[30px] h-[30px] md:w-[48px] md:h-[48px]"></div>
                        <span className="text-[14px] md:text-[14px] lg:text-[16px] text-[#292D32] font-medium">
                            سعیده شمس
                        </span>
                    </div>
                    {isMobile ? (
                        <div className="flex gap-1">
                            <span>4</span>
                            <StarFillSVG
                                width="14"
                                height="14"
                                fill="#21DDB8"
                            />
                        </div>
                    ) : (
                        <Rating score={4} />
                    )}
                </div>
                <div></div>
                <p className="text-[#4E4E4E] text-[14px] md:text-[14px] lg:text-[16px] font-normal">
                    زیبایی ما جایی است که زیبایی طبیعی شما با حرفه‌ای‌ترین خدمات
                    و تخصص کامل می‌درخشد. از آرایش و شینیون گرفته تا خدمات
                    مراقبتی پوست و مو، هر آنچه که برای درخشش شما نیاز است را با
                    بهترین مواد و جد
                </p>
                <div className="bg-[#ECECEC] h-[1px] w-full my-4"></div>
                <div className="flex justify-between items-center w-full text-[#4E4E4E] text-[14px] mt-4">
                    <span>۱۴۰۳/۰۸/۲۶</span>
                    <span>۲۱:۳۵</span>
                </div>
            </div>
           
        </div>
    )
}

export default MainCommemts
