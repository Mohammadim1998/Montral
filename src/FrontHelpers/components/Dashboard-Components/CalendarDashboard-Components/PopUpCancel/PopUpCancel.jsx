import React, { useContext, useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
// Funcs
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// SVG
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
// Redux
import { useDispatch, useSelector } from 'react-redux'
import {
    editOrderAction,
    getCustomerActiveOrdersAction,
    getOrdersAction,
} from '../../../../redux/UserPanel/Orders/OrdersActions'
// components
import ServicesBox from '../ServicesBox/ServicesBox'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PopUpCancel = ({
    customersData,
    handleOpenPopUp,
    isOpenPopUp,
}) => {
    const { salonID , isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [selectedCustomer, setSelectedCustomer] = useState({})
    const [selectedCancelReason, setSelectedCancelReason] = useState('')
    const [selectedService, setSelectedService] = useState({})

    const [IsSendSMS, setIsSendSMS] = useState(false)

    const [isOpenPersonnel, setOIsOpenPersonnel] = useState(false)
    const [isOpenCancelReason, setIsOpenCancelReason] = useState(false)

    const OrdersData = useSelector((state) => state?.CrmOrdersReducer)
    const dispatch = useDispatch()

    const cancelReasons = [
        { _id: 1, title: 'هیچ دلیلی ارائه نشده است' },
        { _id: 2, title: 'هیچ دلیلی ارائه نشده است2' },
    ]

    useEffect(() => {
        const ReqBody = {
            salonID,
        }
        dispatch(getOrdersAction(ReqBody))
    }, [])
    useEffect(() => {
        const ReqBody1 = {
            salonID,
            customerID: selectedCustomer?.userID,
        }
        if (selectedCustomer.userID)
            dispatch(getCustomerActiveOrdersAction(ReqBody1))
    }, [selectedCustomer])

    const checkBoxHandler = (e, order) => {
        const { checked } = e.target
        if (checked) {
            setSelectedService(order)
        } else {
            setSelectedService({})
        }
    }
    const addCancelReservation = () => {
        if (!selectedService || !selectedCancelReason) return
        const DATA = {
            orderID: selectedService._id,
            body: {
                customerID: selectedCustomer.userID,
                salonID,
                sendMessage: IsSendSMS,
                totalPrice: {
                    value: 12345,
                },
                status: 'cancel',
                notes: [{ note: selectedCancelReason }],
            },
        }
        dispatch(editOrderAction(DATA))
        handleOpenPopUp()
    }
    
    return ReactDOM.createPortal(
        <React.Fragment>
            <div
                onClick={handleOpenPopUp}
                className={`${isOpenPopUp ? 'OverlayMori' : ''}`}
            ></div>
            <div
                className={`fixed !z-[70] bg-slateGray ${isMobile ? 'w-full h-full top-0 left-0 p-2' : 'min-w-[50%] min-h-[40%] top-[20%] left-[25%] rounded-[20px] p-4'}`}
            >
                <div className="flex w-full text-left items-center justify-end pt-2">
                    <div className="flex justify-between w-[63%]">
                        <p className="text-[20px] font-bold text-darkGray">
                            {lng('cancelReservation')}
                        </p>
                        <div 
                            onClick={handleOpenPopUp}
                            className="cursor-pointer flex justify-center items-center"
                        >
                            <CloseCircle
                                width="20"
                                height="20"
                                stroke="#222E44"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-2 my-2 px-8 mt-3">
                    <div className="flex flex-col gap-8 mt-8">
                        <div className="flex flex-col gap-2">
                            <p className="text-[18px] font-medium">
                                {lng('CustomerName')}
                            </p>
                            <div
                                onClick={() =>
                                    setOIsOpenPersonnel((prev) => !prev)
                                }
                                className="relative cursor-pointer w-ful h-[40px] px-2 flex justify-between rounded-[5px] border-[#7a7878] border-[1px] "
                            >
                                <div className="flex w-full h-[40px] justify-between items-center px-2">
                                    <span>
                                        {selectedCustomer?.FirstName
                                            ? `${selectedCustomer.FirstName} ${selectedCustomer.LastName}`
                                            : 'نام خود را وارد کنید'}
                                    </span>
                                    {isOpenPersonnel ? (
                                        <ArrowTopSVG width="17" height="17" />
                                    ) : (
                                        <ArrowBottomSVG
                                            width="17"
                                            height="17"
                                        />
                                    )}
                                </div>
                                <div>
                                    {isOpenPersonnel && (
                                        <ul className="absolute z-50 top-[40px] right-0 w-full bg-mainWhite shadow-neumorphism">
                                            {customersData?.map((item) => (
                                                <li
                                                    onClick={() =>
                                                        setSelectedCustomer(
                                                            item
                                                        )
                                                    }
                                                    key={item._id}
                                                    className="w-full h-[35px] flex items-center hover:bg-primaryLess cursor-pointer px-5"
                                                >
                                                    {item.FirstName}
                                            {' '}
                                                    {item.LastName}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                        <ServicesBox
                            checkBoxHandler={checkBoxHandler}
                            OrdersData={OrdersData}
                            selectedCustomer={selectedCustomer}
                            lng={lng}
                            selectedService={selectedService}
                            setSelectedService={setSelectedService}
                        />
                        {OrdersData.CustomerOrders.length &&
                        selectedCustomer.userID ? (
                            <div className="flex flex-col gap-8 mb-3">
                                <div className="flex flex-col gap-2">
                                    <p className="text-[18px] font-medium">
                                        {lng('cancelReason')}
                                    </p>
                                    <div
                                        onClick={() =>
                                            setIsOpenCancelReason(
                                                (prev) => !prev
                                            )
                                        }
                                        className="relative w-full cursor-pointer h-[40px] px-2 flex justify-between rounded-[5px] border-[#7a7878] border-[1px] "
                                    >
                                        <div className="flex w-full h-[40px] justify-between items-center px-2">
                                            <span>
                                                {selectedCancelReason
                                                    ? selectedCancelReason
                                                    : 'هیچ دلیلی ارائه نشده است'}
                                            </span>
                                            {isOpenCancelReason ? (
                                                <ArrowTopSVG
                                                    width="17"
                                                    height="17"
                                                />
                                            ) : (
                                                <ArrowBottomSVG
                                                    width="17"
                                                    height="17"
                                                />
                                            )}
                                        </div>
                                        <div>
                                            {isOpenCancelReason && (
                                                <ul className="absolute top-[38px] right-0 w-full bg-mainWhite shadow-neumorphism">
                                                    {cancelReasons?.map(
                                                        (item) => (
                                                            <li
                                                                onClick={() =>
                                                                    setSelectedCancelReason(
                                                                        item.title
                                                                    )
                                                                }
                                                                key={item._id}
                                                                className="w-full h-[35px] flex items-center hover:bg-primaryLess cursor-pointer px-5"
                                                            >
                                                                {item.title}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3 py-2 h-[73px] w-full  px-2 rounded-[5px] border-[#7a7878] border-[1px] ">
                                    <div className="flex items-center justify-center">
                                        <input
                                            value={IsSendSMS}
                                            onChange={(e) =>
                                                setIsSendSMS(e.target.checked)
                                            }
                                            className="w-[18px] h-[18px] "
                                            type="checkbox"
                                            name=""
                                            id=""
                                        />
                                    </div>
                                    <div className="flex flex-col justify-between">
                                        <p className="text-[16px] font-medium">
                                            ارسال پیام کنسل{' '}
                                        </p>
                                        <p className="text-[14px] font-medium text-[#b6b6b6]">
                                            با ارسال پیامی به مشتری اطلاع دهید
                                            که قرار ملاقات آنها به روز شده است
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="min-h-[110px]"></div>
                        )}
                    </div>
                </div>
                <div className="w-full h-[1px] bg-darkGrayLighter mt-2"></div>
                <div className="flex items-center mt-6 px-5">
                    <button
                        onClick={
                            OrdersData.CustomerOrders.length &&
                            selectedCustomer.userID
                                ? addCancelReservation
                                : null
                        }
                        className={`
                    ${OrdersData.CustomerOrders.length ? 'bg-[#222E44]' : 'bg-[#b7b9be]'}
                    text-[#fff] rounded-[25px] w-[142px] h-[40px]`}
                    >
                        {lng('cancelReservation')}
                    </button>
                </div>
            </div>
        </React.Fragment>,
        document.body
    )
}

export default PopUpCancel
