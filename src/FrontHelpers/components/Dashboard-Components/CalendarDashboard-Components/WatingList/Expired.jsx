'use client'
import { useContext } from 'react'
import DropDown from './DropDown'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import dayjs from 'dayjs'
import jalaliday from 'jalaliday'
import 'dayjs/locale/fa'

dayjs.extend(jalaliday)

const Expired = ({ DataReserves }) => {
    const { orders, defaultUser } = useContext(BusinessDashboard)

    const handleReserveSelect = (item) => {
        console.log('Selected Reserve:', item)
    }

    const handleAddSelect = (item) => {
        console.log('Selected Add Option:', item)
    }

    // فقط سفارش‌هایی که تایم‌شون گذشته
    const expiredOrders = orders.filter(
        (order) => order.endTime < dayjs().unix()
    )

    const formatTimestamp = (timestampInSeconds) => {
        return dayjs
            .unix(timestampInSeconds)
            .calendar('jalali')
            .locale('fa')
            .format('HH:mm - D MMMM YYYY')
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
                {expiredOrders.map((item) => (
                    <div
                        key={item._id}
                        className="bg-[#D9D9D966] rounded-[10px] w-full h-[140px] p-4 shadow-lg mb-4"
                    >
                        <div className="flex items-center gap-4">
                            <div className="border-[#222E4436] border-[2px] rounded-full w-[50px] h-[50px]"></div>
                            <div>
                                <p>سازنده رزرو: {defaultUser}</p>
                                <p className="text-primary text-[10px]">
                                    {formatTimestamp(item.startTime)}
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-6 relative">
                            <p>رزرو شده توسط {item?.userName || '---'}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Expired
