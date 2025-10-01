import './CustomEventTooltip.css'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import React from 'react'
import ProfileCircleSVG from '@src/FrontHelpers/images/dashboardImages/ProfileCircleSVG'
import { formatNumber } from '@src/FrontHelpers/utils/FrontHelperFunctions'

const CustomEventTooltip = ({ event, position, onClose }) => {
    const { top, left } = position

    const startTime = new Intl.DateTimeFormat('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(event.start)
    const endTime = new Intl.DateTimeFormat('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(event.end)
    const lng = FrontLang('dashboard')
    const isPending = event.status === 'pending'
    console.log({ event })
    return (
        <React.Fragment>
            <div onClick={onClose} className="OverlayMori opacity-0"></div>

            <div
                className={`CustomEventTooltip bg-mainWhite drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] rounded-[10px] min-w-[350px] max-w-[390px] ${
                    isPending
                        ? 'border border-r-[#FC5555] border-r-[8px]'
                        : 'border-[#004096] overflow-hidden'
                }`}
                style={{
                    position: 'absolute',
                    top: `${top}px`,
                    left: `${left}px`,
                    zIndex: 9999,
                }}
            >
                {/* Header bar (blue for confirmed) */}
                {!isPending && (
                    <div className="bg-[#004096] h-[36px] text-white text-[12px] flex justify-between p-4 items-center font-semibold min-w-[350px] max-w-[390px]">
                        <span>رزرو شده</span>
                        <span>{`${endTime} - ${startTime}`}</span>
                    </div>
                )}

                <div className="EventTime p-3 w-full">
                    <div
                        className={`flex ${isPending ? 'gap-6' : 'gap-4'} items-center`}
                    >
                        <ProfileCircleSVG
                            width={isPending ? 64 : 56}
                            height={isPending ? 63 : 55}
                            stroke={isPending ? '#FC5555' : '#004096'}
                        />
                        {/* <img
                            className="w-[50px] h-[50px] rounded-full object-cover"
                            src="/icon/page/NargesAbbasi.png"
                            alt="profile"
                        /> */}
                        <div className="flex flex-col gap-1 text-[12px]">
                            <span
                                className={`font-medium leading-3 pt-[2px] text-[15px] ${isPending ? 'text-[#222E44]' : 'text-primary'}`}
                            >
                                {event.userName}
                            </span>
                            {isPending && (
                                <p className="text-[#222E44]">
                                    {event.userEmail || 'mhmd@gmail.com'}
                                </p>
                            )}
                        </div>
                    </div>

                    {isPending && (
                        <div className="w-full h-[1px] bg-slateLight mt-3 mb-4"></div>
                    )}

                    {/* زمان و وضعیت فقط برای pending */}
                    {isPending && (
                        <div className="flex justify-between mb-2">
                            <p className="text-[12px] text-lightGray">
                                {endTime} - {startTime}
                            </p>
                            <p className="text-primary font-bold text-[12px]">
                                در انتظار تایید
                            </p>
                        </div>
                    )}
                    <div className="w-full flex pt-3 items-center justify-between">
                        <div className="flex flex-col ">
                            <p className="text-[14px] text-primary !font-normal">
                                {event.title}
                            </p>

                            <p className="text-[12px] text-[#8C8C8C] !font-normal mt-1">
                                {event.duration} دقیقه با {event.specialistName}
                            </p>
                        </div>
                        <p
                            className={`text-[#8C8C8C] text-[12px] !font-normal`}
                        >
                            {formatNumber(event.price)} {lng('thousandTomans')}
                        </p>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )
}

export default CustomEventTooltip
