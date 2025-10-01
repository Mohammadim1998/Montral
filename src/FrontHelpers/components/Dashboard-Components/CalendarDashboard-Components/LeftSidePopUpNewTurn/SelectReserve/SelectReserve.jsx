import AddCircleSVG2 from '@src/FrontHelpers/images/dashboardImages/AddCircleSVG2'
import { FinalMomentShamsi } from '@src/FrontHelpers/components/Public/Calenadr/MoriFuncs/shamsiFuncs'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import ArrowBottomSVG from '@src/FrontHelpers/images/dashboardImages/ArrowBottomSVG'
import LetterSVG from '@src/FrontHelpers/images/dashboardImages/LetterSVG'
import PersonnelSVG from '@src/FrontHelpers/images/dashboardImages/PersonnelSVG'
import { toast } from 'react-toastify'
import { Tooltip } from 'recharts'
import SimpleTooltip from '@src/FrontHelpers/components/Public/tooltips/SimpleToolTip'

const SelectReserve = ({
    handleSaveReservation,
    selectedService,
    selectedCustomer,
    orderTime,
    serviceDuration,
    orderedServices,
    totalPrice,
    selectedServiceTime,
    handleBack,
    selectedSpecialist,
}) => {
    const lng = FrontLang('dashboard')
    const moment = FinalMomentShamsi().moment
    const startMoment = moment.unix(orderTime)
    const endMoment = startMoment.clone().add(serviceDuration, 'minutes')

    const formattedDate = startMoment.format('dddd jD jMMMM')
    const formattedTimeRange = `${startMoment.format('HH:mm')}${endMoment.format('HH:mm')} - ${startMoment.format('HH:mm')}`
    const sumPrice = (orderedServices || []).reduce((acc, service) => {
        return acc + (service.Price?.value || 0)
    }, 0)

    return (
        <div className="relative h-full w-full flex flex-col">
            <div className="text-right px-2 bg-primary rounded-lg border-b-[2px] border-[#2E2B2B1A] py-3">
                <div className="flex gap-2 items-center text-white cursor-pointer">
                    <span className="text-[18px] !font-semibold">
                        {formattedDate}
                    </span>
                    {/* <ArrowBottomSVG
                        width="15"
                        height="20"
                        stroke="#002A62"
                        strokeWidth={2}
                    /> */}
                </div>
                <div className="flex gap-1 items-center text-white mt-2 text-sm">
                    <span className="text-xs">{formattedTimeRange}</span>
                    <span className="text-[20px]">.</span>
                    <span className="text-xs">تکرار ندارد</span>
                </div>
            </div>

            <div className="flex-1 pl-3 custom-scrollbar mt-6 ">
                <h3 className="text-[20px] text-[#222E44] font-bold mb-2">
                    خدمات
                </h3>

                {(orderedServices || []).map((service, index) => {
                    const start = moment.unix(service.startTime)
                    const end = start.clone().add(service.duration, 'minutes')

                    return (
                        <div
                            key={index}
                            className="border-[1px] border-r-[10px] border-primary rounded-[10px] p-4 text-right mb-4 relative"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-semibold text-gray-800">
                                    {service.name}
                                </span>
                                <span className="text-xs text-gray-500">
                                    {service.Price?.value
                                        ? Number(
                                              service.Price.value
                                          ).toLocaleString()
                                        : '۰'}{' '}
                                    تومان
                                </span>
                            </div>

                            <div className="text-xs text-[#8C8C8C] mb-1">
                                {start.format('HH:mm')} - {end.format('HH:mm')}{' '}
                                {/* {service.employeeName} */}
                            </div>

                            <div className="flex items-center justify-between mt-1">
                                <div className="flex items-center gap-2">
                                    <PersonnelSVG
                                        width={20}
                                        height={20}
                                        stroke="#004096"
                                    />

                                    <span className="text-xs text-blue-500">
                                        {service.specialistName ||
                                            'کاربر انتخاب نشده'}
                                    </span>
                                </div>
                                <SimpleTooltip
                                    text="برای ارسال پیام به مشتتری باید داشبورد خود را ارتقا دهید."
                                    position="top"
                                    bgColor="bg-[#FC5555]"
                                    arrowColor="#FC5555"
                                    textColor="text-white"
                                    rounded="rounded-lg"
                                    padding="px-3 py-2"
                                >
                                    <LetterSVG />
                                </SimpleTooltip>
                            </div>
                        </div>
                    )
                })}

                <div onClick={handleBack} className="mt-5 text-right">
                    <button className="flex items-center gap-1 text-blue-600 text-sm font-medium">
                        <AddCircleSVG2
                            width={40}
                            height={40}
                            className="[&>rect]:fill-newPrimary"
                        />
                        خدمت جدید
                    </button>
                </div>
            </div>

            <div className="sticky bottom-0 left-0 right-0 bg-transparent pt-4 pb-6 border-t-[2px] border-[#2E2B2B1A] z-10">
                <div className="w-full flex justify-between items-center text-[#8C8C8C] pb-2">
                    <h4>{lng('total')}</h4>
                    <h4>
                        {new Intl.NumberFormat('fa-IR').format(sumPrice)}{' '}
                        {lng('Toman')}
                    </h4>
                </div>
                <div className="flex justify-between items-center pt-4">
                    <div className="flex gap-4 items-center pt-4 w-full">
                        <button
                            onClick={() => {
                                if (
                                    !selectedCustomer?._id ||
                                    !orderedServices?.length
                                ) {
                                    // ❌ اگر مشتری یا سرویس انتخاب نشده بود
                                    toast.error('لطفاً مشتری را انتخاب کنید.')
                                    return
                                }

                                // ✅ وقتی همه چی اوکی بود
                                handleSaveReservation()
                            }}
                            className="w-full py-[14px] px-[24px] rounded-[20px] bg-[#B1C9E9] text-[#001D43] text-center font-medium cursor-pointer"
                        >
                            {
                                !selectedCustomer?._id ||
                                !orderedServices?.length
                                    ? lng('continue') // هنوز انتخاب نشده
                                    : lng('save') // همه انتخاب شدن
                            }
                        </button>
                        {/* <button
                            onClick={handleSaveReservation}
                            className="w-[150px] py-[14px] px-[24px] rounded-[20px] bg-transparent border-[1px] border-[#B1C9E9] text-[#001D43] text-center font-medium cursor-pointer"
                        >
                            {lng('edit')}
                        </button>
                    </div>
                    <div className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px] border-primary border-[1px]">
                        <MoreSVG width="25" height="25" stroke="#004096" />
                     */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SelectReserve
