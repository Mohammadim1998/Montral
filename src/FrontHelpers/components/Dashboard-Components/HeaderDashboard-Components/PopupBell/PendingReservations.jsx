import React, { useContext, useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import dayjs from 'dayjs'
import jalaliday from 'jalaliday'
import { toast } from 'react-toastify'

import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import MoreSVG from '@src/FrontHelpers/images/dashboardImages/MoreSVG'
import TickSquareSVG from '@src/FrontHelpers/images/dashboardImages/TickSquareSVG'
import AddSquareSVG from '@src/FrontHelpers/images/dashboardImages/AddSquareSVG'
import MoneyChangeSVG from '@src/FrontHelpers/images/dashboardImages/MoneyChangeSVG'
import ProfileCircleSVG from '@src/FrontHelpers/images/dashboardImages/ProfileCircleSVG'

import {
    confirmOrderAction,
    deleteOrderAction,
    editOrderAction,
} from '@src/FrontHelpers/redux/UserPanel/Orders/OrdersActions'

dayjs.extend(jalaliday)

const PendingReservations = () => {
    const { orders, defaultUser, isMobile } = useContext(BusinessDashboard)
    const dispatch = useDispatch()
    const [openMenuId, setOpenMenuId] = useState(null)

    const toggleMenu = (id) => {
        setOpenMenuId((prev) => (prev === id ? null : id))
    }

    const formatTimestamp = (timestampInSeconds) => {
        return dayjs
            .unix(timestampInSeconds)
            .calendar('jalali')
            .locale('fa')
            .format('D MMMM YYYY - HH:mm')
    }

    const handleMenuClick = async (action, item) => {
        try {
            if (action === 'confirm') {
                await dispatch(
                    confirmOrderAction({
                        orderID: item._id,
                        salonID: item.salonID,
                    })
                )
                toast.success('رزرو با موفقیت تایید شد.')
            } else if (action === 'cancel') {
                await dispatch(
                    editOrderAction({
                        orderID: item._id,
                        salonID: item.salonID, // 👈 ضروریه
                        body: { status: 'cancelled' },
                    })
                )
                toast.success('رزرو با موفقیت کنسل شد.')
            }

            setOpenMenuId(null)
        } catch (error) {
            toast.error('خطا در انجام عملیات رزرو')
            console.error('❌ Reservation error:', error)
        }
    }
    const pendingOrders = orders?.filter((order) => order.status === 'pending')

    const DataMenuReserve = [
        {
            title: 'تایید رزرو',
            icon: <TickSquareSVG width="20" height="20" stroke="#004096" />,
            action: 'confirm',
        },
        {
            title: 'کنسل رزرو',
            icon: <AddSquareSVG width="20" height="20" stroke="#004096" />,
            action: 'cancel',
        },
        {
            title: 'جابجایی زمان رزرو',
            icon: <MoneyChangeSVG width="20" height="20" stroke="#004096" />,
            action: 'reschedule',
        },
    ]

    return (
        <div className="mt-5">
            {pendingOrders?.map((item) => (
                <div
                    key={item._id}
                    className="bg-mainWhite rounded-[10px] w-full h-[140px] p-4 shadow-lg mt-4"
                >
                    <div className="flex items-center gap-4">
                        <div className="border-[#FC5555] border-[2px] rounded-full w-[50px] h-[50px] flex items-center justify-center">
                            <ProfileCircleSVG
                                width="50"
                                height="50"
                                stroke={isMobile ? '#000' : '#004096'}
                            />
                        </div>
                        <div>
                            <p>{defaultUser}</p>
                            <p className="text-primary text-[10px]">
                                {formatTimestamp(item.startTime)}
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-6 relative">
                        <p>رزرو شده توسط {defaultUser}</p>

                        <div
                            className="w-6 h-6 relative z-[100] rounded-full border-[1px] border-primary p-1 flex justify-center items-center cursor-pointer"
                            onClick={() => toggleMenu(item._id)}
                        >
                            <MoreSVG
                                width="32"
                                height="32"
                                strokeColor="#004096"
                            />
                        </div>

                        {openMenuId === item._id && (
                            <div className="absolute top-2 left-0 bg-white shadow-md rounded-md p-2 w-[180px] text-[#222E44] text-[10px] z-[50]">
                                <ul className="text-right">
                                    {DataMenuReserve.map((menuItem) => (
                                        <li
                                            key={menuItem.title}
                                            className="flex items-center hover:bg-primaryLess rounded px-1 py-1 cursor-pointer"
                                            onClick={() =>
                                                handleMenuClick(
                                                    menuItem.action,
                                                    item
                                                )
                                            }
                                        >
                                            <div>{menuItem.icon}</div>
                                            <p className="py-1 px-2 text-[14px]">
                                                {menuItem.title}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default PendingReservations
