import { useContext } from 'react'
import DropDown from './DropDown'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import dayjs from 'dayjs'
import jalaliday from 'jalaliday'

dayjs.extend(jalaliday)

const Reserved = ({ DataReserves }) => {
    const { isMobile, orders, defaultUser, confirmedOrders } = useContext(BusinessDashboard)

    const handleReserveSelect = (item) => {
        console.log('Selected Reserve:', item)
    }

    const handleAddSelect = (item) => {
        console.log('Selected Add Option:', item)
    }

  
        console.log('confirmedOrders:', confirmedOrders)

    const formatTimeRange = (start, end) => {
        const s = dayjs.unix(start).format('HH:mm')
        const e = dayjs.unix(end).format('HH:mm')
        return `${s} - ${e}`
    }

    return (
        <>
            <div className="flex justify-between items-center p-3">
                <DropDown
                    items={DataReserves}
                    buttonText="همه رزروها"
                    onItemSelect={handleReserveSelect}
                    className="text-[#222E44] text-[10px] md:text-[12px]"
                    buttonClass="bg-white"
                    width="180px"
                />
                <DropDown
                    items={[{ title: 'نوبت جدید' }, { title: 'کنسلی' }]}
                    buttonText="افزودن"
                    onItemSelect={handleAddSelect}
                    className="w-[101px] text-[#222E44] text-[10px] md:text-[12px]"
                    buttonClass="bg-primary text-white text-[12px]"
                    width="101px"
                />
            </div>

            <div className="mt-5">
                {confirmedOrders?.map((item) => (
                    <div
                        key={item._id}
                        className="bg-mainWhite rounded-[10px] w-full h-fit p-4 shadow-lg mt-4"
                    >
                        <div className="flex items-center gap-4">
                            <div className="border-[2px] rounded-full w-[50px] h-[50px] bg-gray-100"></div>
                            <div>
                                <p>{item?.userName || 'کاربر ناشناس'}</p>
                                <p className="text-darkGray text-[10px]">
                                    {item?.userEmail || ''}
                                </p>
                            </div>
                        </div>

                        <div className="w-full h-[1px] bg-[#222E441A] my-2"></div>

                        <div className="flex justify-between items-center mt-6 relative">
                            <p className="text-[#8C8C8C] text-[12px]">
                                {formatTimeRange(item.startTime, item.endTime)}
                            </p>
                            <p className="text-primary text-[12px]">{item?.status === "confirmed" ? 'رزرو شده' :''}</p>
                        </div>

                        <div className="flex justify-between items-center mt-6 relative">
                            <p className="text-[#8C8C8C] text-[12px] font-semibold">
                                {item?.orderedServices?.[0]?.name || 'سرویس نامشخص'}
                            </p>
                            <p className="text-primary text-[12px]">
                                {item?.orderedServices?.[0]?.Price?.value?.toLocaleString() || '۰'} تومان
                            </p>
                        </div>

                        <div className="flex justify-between items-center mt-6 relative">
                            <p className="text-[#222E44] text-[12px]">
                                {item?.serviceDuration} دقیقه با{' '}
                                {item?.orderedServices?.[0]?.specialistName || '—'}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Reserved
