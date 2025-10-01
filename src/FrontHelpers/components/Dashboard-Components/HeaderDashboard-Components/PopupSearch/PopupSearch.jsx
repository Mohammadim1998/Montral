import React, { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import InfoCircleSVG from '../../../../images/dashboardImages/InfoCircleSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { getSalonCRM } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import ImageProfile from '../ImageProfile/ImageProfile'
import moment from 'moment-jalaali'
import ProfileCircleSVG from '@src/FrontHelpers/images/dashboardImages/ProfileCircleSVG'
moment.loadPersian({ dialect: 'persian-modern' })

const PopupSearch = ({ handleOpenSearch }) => {
    const { salonID, finalData, isMobile, confirmedOrders } =
        useContext(BusinessDashboard)
    console.log('confirmedOrders', confirmedOrders)
    const lng = FrontLang('dashboard')
    const [isOpenLeftSidePopup, setIsOpenLeftSidePopup] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [searchInput, setSearchInput] = useState('')

    const dataAllStruct = [
        { title: 'پرداخت ها', value: '1500000 تومان' },
        { title: 'رزروها', value: '3 رزرو' },
        { title: 'گیفت کارها', value: '5 گیفت' },
        { title: 'امتیاز', value: '8 امتیاز' },
        { title: 'کنسل شده ها', value: '6 کنسلی' },
    ]

    const dataMenu = [
        { title: 'مشخصات مشتری' },
        { title: 'عملکرد کلی' },
        { title: 'رزروهایی که انجام شده' },
        { title: 'نظراتی که ثبت شده' },
    ]
    const mainState = useSelector(
        (state) => state.SalonUserPanelReducer?.Salons[0]?.CRM?.Customers
    )
    const dispatch = useDispatch()

    const [csvData, setCsvData] = useState({
        mainData: [],
        filteredData: [],
        ErrorList: [],
    })
    useEffect(() => {
        const ReqData = {
            salonID,
        }
        if (!mainState) dispatch(getSalonCRM(ReqData))
    }, [mainState, dispatch])

    const [allCustomers, setAllCustomers] = useState(
        finalData[0]?.CRM?.Customers
    )
    const filteredOrders = confirmedOrders?.filter((order) => {
    const search = searchInput.toLowerCase()
    const serviceName = order?.orderedServices?.[0]?.name?.toLowerCase() || ''
    const customerName = order?.userName?.toLowerCase() || ''
    const specialistName =
        order?.orderedServices?.[0]?.specialistName?.toLowerCase() || ''

    return (
        serviceName.includes(search) ||
        customerName.includes(search) ||
        specialistName.includes(search)
    )
})

    const filteredCustomers = allCustomers?.filter((customer) => {
        const fullName = customer.FullName?.toLowerCase() || ''
        const email = customer.email?.toLowerCase() || ''
        const search = searchInput.toLowerCase()
        return fullName.includes(search) || email.includes(search)
    })

    const handleOpenPopup = () => {
        setIsOpenLeftSidePopup((prev) => !prev)
    }

    const handleCustomerClick = (customer) => {
        setSelectedCustomer(customer)
        setIsOpenLeftSidePopup(true)
    }

    return (
        <div
            className={`fixed left-0 top-0 !z-40 bg-gray-50 w-full h-full overflow-y-auto ${isMobile ? '' : 'md:px-[50px] lg:px-[150px] pt-[50px]'}`}
        >
            <div
                onClick={handleOpenSearch}
                className={`flex justify-end cursor-pointer ${isMobile ? 'm-5' : 'mb-5'}`}
            >
                <CloseCircle width="25" height="25" stroke="#004096" />
            </div>
            <form
                className={`w-full ${isMobile ? 'px-5 h-[30px]' : 'md:h-[40px] lg:h-[53px]'}`}
            >
                {isMobile && (
                    <label className="block px-5 my-2 text-darkGray text-[16px]">
                        {lng('search')}
                    </label>
                )}
                <input
                    type="text"
                    placeholder={lng('searchContent')}
                    className={`w-full h-full px-5 text-[14px] md:text-[18px] lg:text-[24px] border-[1px] border-gray-100 rounded-[8px] placeholder:text-primary-700 text-primary-700 ${isMobile ? '' : ''}`}
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
            </form>
            <div
                className={`flex flex-col md:flex-row mx-auto justify-center md:items-start items-center mt-10 w-full ${isMobile ? 'gap-12' : 'gap-28'}`}
            >
                {/* ستون رزروها */}
                <div
                    className={`mt-8 ${isMobile ? 'w-full px-5' : 'w-1/2 text-center'}`}
                >
                    <h3 className="text-primary font-semibold text-[14px] md:text-[20px]">
                        {lng('newReserves')}
                    </h3>
                    <ul className="w-full lg:w-[400px] overflow-y-auto mt-4 mx-auto">
                        {filteredOrders?.map((item) => {
                            const date = moment.unix(item.startTime)
                            const day = date.format('dddd')
                            const time = date.format('HH:mm')
                            const dayOfMonth = date.format('jD')
                            const monthName = date.format('jMMMM')

                            return (
                                <div
                                    key={item._id}
                                    className="flex flex-col gap-2 mt-4 border-[#0040965E] border-[1px] py-4 px-3 rounded-[8px] border-r-[8px] md:border-r-[10px] border-r-[#0040965E] text-right"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-base md:text-lg text-[#222E44]">
                                            {dayOfMonth} {monthName}
                                        </span>
                                        <span className="text-[#8C8C8C] text-sm md:text-base font-bold">
                                            {day} {time}
                                        </span>
                                        <p className="text-[10px] md:text-xs text-[#004096]">
                                            {item?.status === 'confirmed'
                                                ? 'رزرو شده'
                                                : ''}
                                        </p>
                                    </div>
                                    <div className="flex justify-between items-center my-1 md:my-2">
                                        <p className="font-bold text-base md:text-lg text-[#222E44]">
                                            {item.orderedServices[0]?.name ||
                                                'سرویس نامشخص'}
                                        </p>
                                        <p className="text-[10px] md:text-xs text-[#8C8C8C] font-bold">
                                            {item.totalPrice?.value?.toLocaleString()}{' '}
                                            تومان
                                        </p>
                                    </div>
                                    <p className="text-[#8C8C8C] text-sm md:text-base font-bold">
                                        {item.userName} {item?.serviceDuration}{' '}
                                        دقیقه با{' '}
                                        {item?.orderedServices?.[0]
                                            ?.specialistName || '—'}
                                    </p>
                                </div>
                            )
                        })}
                    </ul>
                </div>

                {/* ستون مشتری‌ها */}
                <div
                    className={`my-8 ${isMobile ? 'w-full px-5' : 'w-1/2 text-center'}`}
                >
                    <h3 className="text-primary font-semibold text-[14px] md:text-[20px]">
                        {lng('newCustomesr')}
                    </h3>
                    <ul className="w-full overflow-y-auto mt-4">
                        {filteredCustomers?.map((item) => (
                            <div
                                key={item._id}
                                onClick={() => handleCustomerClick(item)}
                                className="h-[70px] w-full flex gap-1 border-[#CED1D6] border-b-[1px] items-center cursor-pointer mt-3"
                            >
                                <div className="w-[50px] h-[50px] flex items-center justify-center">
                                    {item.imageSrc ? (
                                        <img
                                            className="w-full h-full rounded-full border-primary border-[1px]"
                                            src={item.imageSrc}
                                            alt=""
                                        />
                                    ) : (
                                        <ProfileCircleSVG
                                            width="36"
                                            height="35"
                                            stroke={`${isMobile ? '#000' : '#004096'}`}
                                        />
                                    )}
                                </div>
                                <div className="">
                                    <p className="text-primary text-start">
                                        {item.FullName}
                                    </p>
                                    <p className="text-[#4EA999] text-start">
                                        {item.email}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </ul>
                </div>
                                {isOpenLeftSidePopup && selectedCustomer && (
                        <LeftSidePopUp
                            handleOpenPopUp={handleOpenPopup}
                            isMobile={isMobile}
                        >
                            <div className="">
                                <div
                                    onClick={handleOpenPopup}
                                    className="flex justify-end p-2 cursor-pointer"
                                >
                                    <CloseCircle
                                        width="30"
                                        height="30"
                                        stroke="#004096"
                                    />
                                </div>
                                <div
                                    className={`flex items-center gap-4 mx-auto w-full p-10 ${isMobile ? 'flex-col-reverse h-screen overflow-y-auto' : 'flex-row'}`}
                                >
                                    <div
                                        className={` ${isMobile ? 'w-full' : 'min-w-[60%] min-h-screen'}`}
                                    >
                                        <p className="text-[#001633] text-[24px]">
                                            عملکرد کلی
                                        </p>
                                        <ul className="flex flex-col md:grid grid-cols-2 gap-4 text-[#222E44] mt-5">
                                            {dataAllStruct.map((item) => (
                                                <li
                                                    key={item.title}
                                                    className="border-[1px] rounded-[10px] min-w-full text-[12px] md:text-[14px] p-2"
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <p>{item.title}</p>
                                                        <InfoCircleSVG
                                                            width="25"
                                                            height="25"
                                                            stroke="#D0E0F5"
                                                        />
                                                    </div>
                                                    <div className="bg-[#D0E0F5] rounded-[5px] h-[26px] flex items-center justify-center text-[8px] md:text-[10px] mt-4 text-[#001D43]">
                                                        {item.value}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div
                                        className={` ${isMobile ? 'w-full' : 'min-w-[40%] min-h-screen border-r-[4px] border-[#222E4445] p-4'}`}
                                    >
                                        <div className="flex items-center justify-between gap-5 mt-4 border-[#CED1D6] border-b-[1px] pb-4">
                                            <div>
                                                <p className="text-primary">
                                                    {selectedCustomer?.FullName}
                                                </p>
                                                <p className="text-[#4EA999]">
                                                    {selectedCustomer?.email}
                                                </p>
                                            </div>
                                            <div
                                                className={`w-[30px] h-[30px] lg:w-[50px] lg:h-[50px]`}
                                            >
                                                {selectedCustomer.imageSrc ? (
                                                    <img
                                                        className="w-full h-full rounded-full border-primary border-[1px] "
                                                        src={
                                                            selectedCustomer.imageSrc
                                                        }
                                                        alt=""
                                                    />
                                                ) : (
                                                    <ImageProfile />
                                                )}
                                            </div>
                                        </div>
                                        <button className="bg-primary text-white rounded-[10px] w-full h-[48px] my-4">
                                            رزرو کردن
                                        </button>
                                        <p className="text-center text-primary">
                                            دسترسی سریع
                                        </p>
                                        <div className="h-[1px] w-full bg-[#2E2B2B1A] my-4"></div>
                                        <ul className="text-[#001633]">
                                            {dataMenu.map((item) => (
                                                <li
                                                    key={item.title}
                                                    className="h-[43px] hover:bg-[#D0E0F5] rounded-[10px] p-2 mt-4"
                                                >
                                                    {item.title}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </LeftSidePopUp>
                    )}
            </div>
        </div>
    )
}

export default PopupSearch
