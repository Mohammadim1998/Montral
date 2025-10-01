import React, { useState } from 'react'
// Functions
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// SVG
import AddCircleSVG from '../../../../images/dashboardImages/AddCircleSVG'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'
import MoreSVGWhite from '../../../../images/dashboardImages/MoreSVGWhite'
// components
import LeftSidePopUpSelectCustomer from '../../CalendarDashboard-Components/LeftSidePopUpSelectCustomer/LeftSidePopUpSelectCustomer'
import LeftSidePopUpSelectService from '../../CalendarDashboard-Components/LeftSidePopUpSelectService/LeftSidePopUpSelectService'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import SelectCustomer from '../../CalendarDashboard-Components/SelectCustomer/SelectCustomer'
import CustomerProfile from '../../CalendarDashboard-Components/CustomerProfile/CustomerProfile'
import DateShow from '../../CalendarDashboard-Components/DateShow/DateShow'
import SelectService from '../../CalendarDashboard-Components/SelectService/SelectService'
import ServiceInfo from '../../CalendarDashboard-Components/ServiceInfo/ServiceInfo'
import Total from '../../CalendarDashboard-Components/Total/Total'
// redux
import { useDispatch, useSelector } from 'react-redux'
import { addCustomerOrderAction } from '../../../../redux/UserPanel/Orders/OrdersActions'

const MainInformation = ({
    handleOpenPopUp,
    reservationData,
    setReservationData,
    mainState,
    salonID,
    calendarTimeStamp,
    setSelectedTimeStamp,
    notes,
    isMobile,
}) => {
    const lng = FrontLang('dashboard')

    const [edit, setEdit] = useState(false)
    const [editProfile, setEditProfile] = useState(false)
    const [selectEditBtnItem, setSelectEditBtnItem] = useState('')

    const [isOpenSelectService, setIsOpenSelectService] = useState(false)

    const [isOpenSelectCustomer, setIsOpenSelectCustomer] = useState(false)

    console.log(mainState)

    const dispatch = useDispatch()

    const handleEditBtn = () => {
        setEdit((prev) => !prev)
    }
    const handleEditProfile = () => {
        setEditProfile((prev) => !prev)
    }
    const handleEditBtnItem = (title) => {
        setSelectEditBtnItem(title)
        handleEditBtn()
    }
    const handleSelectCustomer = (item) => {
        setReservationData({
            ...reservationData,
            ['customer']: item,
        })
        handleOpenSelectCustomer()
    }
    const handleOpenSelectCustomer = () => {
        setIsOpenSelectCustomer((prev) => !prev)
    }

    const handleSelectService = (item) => {
        setReservationData({
            ...reservationData,
            ['services']: [...reservationData.services, item],
        })
        handleOpenSelectService()
    }
    const handleOpenSelectService = () => {
        setIsOpenSelectService((prev) => !prev)
    }
    const MenuEditData = [
        { ID: 'editReservation', title: lng('editReservation') },
        { ID: 'reschedule', title: lng('reschedule') },
        { ID: 'cancel', title: lng('cancel') },
    ]

    const addCustomerOrder = () => {
        const serviceOrdered = reservationData.services?.map((service) => {
            return {
                serviceID: service._id,
                isType: true,
                name: service.name,
                specialistID:
                    service?.Price[0].employersSpeceficPrice[0].specialistID,
                specialistName: 'mohammad test',
                Price: {
                    value: service.Price[0].employersSpeceficPrice[0].value,
                },
            }
        })
        if (!reservationData.customer || !reservationData.services?.length) {
            console.log('err')
            return
        }
        const Data = {
            body: {
                salonID,
                customerID: reservationData?.customer?.userID,
                orderedServices: serviceOrdered,
                notes,
                totalPrice: {
                    value: 1234,
                },
            },
        }
        dispatch(addCustomerOrderAction(Data))
        handleOpenPopUp()
    }

    return (
        <div
            className={` information ${isMobile ? ' overflow-y-auto p-3 ' : 'p-2'} `}
        >
            {reservationData.customer ? (
                <CustomerProfile
                    editProfile={editProfile}
                    selectedCustomer={reservationData.customer}
                    handleEditProfile={handleEditProfile}
                    handleOpenSelectCustomer={handleOpenSelectCustomer}
                    isMobile={isMobile}
                />
            ) : (
                <SelectCustomer
                    handleOpenSelectCustomer={handleOpenSelectCustomer}
                    isMobile={isMobile}
                />
            )}
            <DateShow
                setSelectedTimeStamp={setSelectedTimeStamp}
                calendarTimeStamp={calendarTimeStamp}
                reservationData={reservationData}
                edit={edit}
                isMobile={isMobile}
            />
            {reservationData.services?.length ? (
                <ServiceInfo
                    isServicesSection
                    handleOpenSelectService={handleOpenSelectService}
                    selectedService={reservationData.services}
                    isMobile={isMobile}
                />
            ) : (
                <SelectService
                    handleOpenSelectService={handleOpenSelectService}
                    isMobile={isMobile}
                />
            )}

            {reservationData.services?.length && reservationData.services ? (
                <div
                    onClick={handleOpenSelectService}
                    className={`gap-4 flex justify-between items-center  cursor-pointer ${isMobile ? '' : 'mt-8'}`}
                >
                    <AddCircleSVG width="25" height="25" />
                    <span
                        className={`text-primary ${isMobile ? 'text-[13px]' : 'text-[18px]'}`}
                    >
                        {lng('addNewService')}
                    </span>
                </div>
            ) : null}

            <div className="w-full h-[1px] bg-midSlate my-3"></div>

            <Total
                selectedService={reservationData.services}
                isMobile={isMobile}
            />
            <div
                className={`flex items-center gap-5 justify-center text-darkGray text-[12px] ${isMobile ? 'mt-3' : 'mt-7'}`}
            >
                {!edit ? (
                    <button
                        onClick={addCustomerOrder}
                        className={`bg-lightIndigo hover:bg-primary hover:text-mainWhite ${isMobile ? 'w-[140px] h-[30px] rounded-[10px]' : 'w-[153px] h-[38px] rounded-[20px]'} `}
                    >
                        {lng('record')}
                    </button>
                ) : null}
                <button
                    onClick={handleEditBtn}
                    className={`bg-lightIndigo hover:bg-primary hover:text-mainWhite ${isMobile ? 'w-[140px] h-[30px] rounded-[10px]' : 'w-[153px] h-[38px] rounded-[20px]'} `}
                >
                    {lng('edit')}
                </button>
                {reservationData.services?.length && edit ? (
                    <ul className="relative bg-mainWhite w-[150px] p-1 rounded-[10px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                        {MenuEditData.map((item) => (
                            <li
                                key={item.ID}
                                onClick={() => handleEditBtnItem(item.title)}
                                className={`mt-2 px-2 cursor-pointer ${item.title === lng('cancel')
                                    ? 'text-red'
                                    : ''
                                    }`}
                            >
                                {item.title}
                            </li>
                        ))}
                        <div className="absolute bg-primary w-[24px] h-[24px] rounded-[5px] left-0 -top-3">
                            <MoreSVGWhite width="25" height="25" />
                        </div>
                    </ul>
                ) : null}
                {reservationData.services?.length && edit ? (
                    <div className="bg-primary text-[15px] px-5 mx-3 w-[400px] h-[100px] rounded-[20px] fixed z-[20] top-5 flex justify-between items-center text-mainWhite">
                        <p>{lng('reserved')}</p>
                        <div className="flex items-center">
                            <p>{lng('edit')}</p>
                            <ArrowLeftNavSVG width="25" height="25" />
                        </div>
                    </div>
                ) : null}
            </div>

            {isOpenSelectCustomer ? (
                <LeftSidePopUp
                    handleOpenPopUp={handleOpenPopUp}
                    isMobile={isMobile}
                >
                    <LeftSidePopUpSelectCustomer
                        mainState={mainState}
                        handleOpenSelectCustomer={handleOpenSelectCustomer}
                        handleOpenPopUp={handleOpenPopUp}
                        handleSelectCustomer={handleSelectCustomer}
                        isMobile={isMobile}
                    />
                </LeftSidePopUp>
            ) : null}

            {isOpenSelectService ? (
                <LeftSidePopUp
                    isMobile={isMobile}
                    handleOpenPopUp={handleOpenPopUp}
                >
                    <LeftSidePopUpSelectService
                        handleOpenSelectService={handleOpenSelectService}
                        handleSelectService={handleSelectService}
                        handleOpenPopUp={handleOpenPopUp}
                        mainState={mainState}
                        isMobile={isMobile}
                    />
                </LeftSidePopUp>
            ) : null}
        </div>
    )
}

export default MainInformation
