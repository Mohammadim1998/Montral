'use client'

import React, { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getSalonServicesAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import ChooseServiceSVG from '../../../../images/dashboardImages/ChooseServiceSVG'
import ChooseCustomerSVG from '../../../../images/dashboardImages/ChooseCustomerSVG'
import NewTurnMenuBar from '../../../Dashboard-Components/CalendarDashboard-Components/NewTurnMenuBar/NewTurnMenuBar'
import SelectCustomer from '../SelectCustomer/SelectCustomer'
import MainServices from '../../../Dashboard-Components/CalendarDashboard-Components/MainServices/MainServices'
import { toast } from 'react-toastify'
import SelectCustomerSVG2 from '@src/FrontHelpers/images/dashboardImages/SelectCustomerSVG2'
import { addCustomerOrderAction } from '@src/FrontHelpers/redux/UserPanel/Orders/OrdersActions'
import SelectReserve from './SelectReserve/SelectReserve'
import EditReservePage from './EditReservePage/EditReservePage'

const LeftSidePopUpNewTurn = ({
    handleOpenNewCustomerPopUp,
    handleOpenPopUp,
    calendarTimeStamp,
}) => {
    const lng = FrontLang('dashboard')
    const { salonID, isMobile } = useContext(BusinessDashboard)
    const dispatch = useDispatch()

    // States
    const [serviceDuration, setServiceDuration] = useState(null)
    const [orderedServices, setOrderedServices] = useState([])
    const [totalPrice, setTotalPrice] = useState(null)
    const [selectMenuItem, setSelectMenuItem] = useState('')
    const [selectedCustomer, setSelectedCustomer] = useState({})
    const [selectedService, setSelectedService] = useState()
    const [selectedServicePrice, setSelectedServicePrice] = useState('')
    const [selectedServiceTime, setSelectedServiceTime] = useState('')
    const [orderTime, setOrderTime] = useState(null)
    const [note, setNote] = useState('')
    const [notes, setNotes] = useState([])
    const [selectedSpecialist, setSelectedSpecialist] = useState('')
    const [specialistPerService, setSpecialistPerService] = useState({})

    const [step, setStep] = useState('selectService')
    const getLatestEndTime = () => {
        if (orderedServices.length === 0) return orderTime

        const lastService = orderedServices[orderedServices.length - 1]
        return lastService.startTime + lastService.duration * 60
    }

    const handleSelectedSpecialist = (specialist, serviceId) => {
        const service = selectedService
        const duration = service?.Price?.[0]?.time?.value || 0
        const price = service?.Price?.[0]?.value || 0

        const startTime = getLatestEndTime()

        const orderedService = {
            serviceID: service._id,
            name: service.name,
            Price: {
                value: price,
                Currency: 'IRT',
            },
            duration: Number(duration),
            startTime,
            specialistName: specialist.FullName,
            specialistID: specialist._id,
        }

        setSpecialistPerService((prev) => ({
            ...prev,
            [serviceId]: specialist,
        }))

        setOrderedServices((prev) => [...prev, orderedService])
        setStep('selectService')
        setSelectedService(null)
    }

    // Load services
    useEffect(() => {
        dispatch(getSalonServicesAction({ salonID }))
    }, [dispatch, salonID])

    useEffect(() => {
        if (calendarTimeStamp) {
            setOrderTime(calendarTimeStamp)
        }
    }, [calendarTimeStamp])

    const date = new Date(orderTime * 1000)

    const readable = new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'full',
        timeStyle: 'short',
    }).format(date)

    const handleSelectItemMenu = (id) => setSelectMenuItem(id)

    const addNoteHandler = () => {
        if (note.trim()) {
            setNotes((prev) => [...prev, { note }])
            setNote('')
        }
    }
    useEffect(() => {
        if (orderedServices.length > 0) {
            const totalPriceSum = orderedServices.reduce(
                (acc, service) => acc + (service.price || 0),
                0
            )

            const totalDurationSum = orderedServices.reduce(
                (acc, service) => acc + (service.duration || 0),
                0
            )

            setTotalPrice({ value: totalPriceSum, Currency: 'IRT' })
            setServiceDuration(totalDurationSum)
        }
    }, [orderedServices])

    // Submit to API
    const handleSaveReservation = async () => {
        if (!selectedCustomer?._id || orderedServices.length === 0) {
            toast.error('لطفاً مشتری و حداقل یک خدمت را انتخاب کنید.')
            return
        }

        const startTime = orderTime
        const totalDuration = orderedServices.reduce(
            (acc, s) => acc + (s.duration || 0),
            0
        )
        const endTime = startTime + totalDuration * 60

        const orderData = {
            body: {
                salonID,
                customerID: selectedCustomer.userID,
                startTime,
                endTime,
                serviceDuration: totalDuration,
                orderedServices,
                notes,
                totalPrice,
                status: 'pending',
            },
        }

        console.log('🚀 Final Order Data:', orderData)

        try {
            const data = await dispatch(addCustomerOrderAction(orderData))

            if (data) {
                toast.success('رزرو با موفقیت انجام شد.')
                handleOpenPopUp()
            }
        } catch (error) {
            console.error('❌ Error:', error)
            toast.error('خطا در ثبت رزرو')
        }
    }

    const FeatureMenuData = [
        {
            ID: 'service',
            title: lng('selectService'),
            image: <ChooseServiceSVG />,
        },
        {
            ID: 'customer',
            title: lng('selectCustomer'),
            image: <ChooseCustomerSVG />,
        },
    ]
    const handleBack = () => {
        setSelectedService(null)
        setSelectedSpecialist(null)
        setStep('selectService')
    }
    console.log({ selectedService })

    return (
        <div className="">
            {/* Header */}
            <div
                className={`flex w-full items-center text-center justify-between ${isMobile ? 'h-[60px] px-4 py-2' : 'md:h-[50px] lg:h-[70px] p-5'}`}
            >
                <h2
                    className={`text-darkGray w-full text-[18px] lg:text-[22px]`}
                >
                    {lng('SetUpNewReservation')}
                </h2>
                <div
                    className="cursor-pointer w-fit  scale-125"
                    onClick={(e) => handleOpenPopUp()}
                >
                    <CloseCircle
                        width={isMobile ? '25' : '30'}
                        height={isMobile ? '25' : '30'}
                        stroke={isMobile ? '#222E44' : '#004096'}
                    />
                </div>
            </div>

            <div className="w-[87%] mx-auto  h-[1px] bg-midSlate my-2"></div>

            {isMobile && (
                <div className="flex w-full justify-center">
                    <NewTurnMenuBar
                        selectMenuItem={selectMenuItem}
                        FeatureMenuData={FeatureMenuData}
                        handleSelectItemMenu={handleSelectItemMenu}
                    />
                </div>
            )}

            <section className="flex flex-row-reverse justify-between w-full  min-h-[200px]">
                {!isMobile && (
                    <div className="flex justify-center w-[40%]">
                        {selectMenuItem === 'customer' && (
                            <SelectCustomer
                                handleOpenNewCustomerPopUp={
                                    handleOpenNewCustomerPopUp
                                }
                                selectedCustomer={selectedCustomer}
                                setSelectedCustomer={setSelectedCustomer}
                            />
                        )}
                        <div
                            onClick={() => {
                                handleSelectItemMenu('customer')
                            }}
                            className={`${isMobile ? 'mt-1' : 'mt-5'} ${selectMenuItem === 'customer' ? 'hidden' : 'flex-col justify-center items-center cursor-pointer'}`}
                        >
                            <div
                                className={`bg-primaryLess [&>svg>path]:stroke-primary flex justify-center items-center mx-auto w-max rounded-[15px]`}
                            >
                                <SelectCustomerSVG2 />
                            </div>
                            <p className="text-darkGray mt-2">
                                {lng('selectCustomer')}
                            </p>
                        </div>
                    </div>
                )}

                {!isMobile && (
                    <div className="h-[calc(100svh-_105px)] w-[2px] bg-midSlate my-2"></div>
                )}

                <div className="w-[60%] max-h-full md:max-h-[90vh] flex flex-col overflow-hidden">
                    <div className="flex-1 overflow-y-auto px-3 xl:px-6">
                        {isMobile && (
                            <>
                                {selectMenuItem === 'customer' && (
                                    <SelectCustomer
                                        handleOpenNewCustomerPopUp={
                                            handleOpenNewCustomerPopUp
                                        }
                                        selectedCustomer={selectedCustomer}
                                        setSelectedCustomer={
                                            setSelectedCustomer
                                        }
                                    />
                                )}
                                {selectMenuItem === 'service' && (
                                    <MainServices
                                        selectedService={selectedService}
                                        setSelectedService={setSelectedService}
                                        reservationData={{ services: [] }}
                                        setReservationData={() => {}}
                                        handleSelectedSpecialist={
                                            handleSelectedSpecialist
                                        }
                                    />
                                )}
                            </>
                        )}

                        {!isMobile && step === 'selectService' && (
                            <MainServices
                                selectedService={selectedService}
                                setSelectedService={setSelectedService}
                                reservationData={{ services: [] }}
                                setReservationData={() => {}}
                                handleSelectedSpecialist={
                                    handleSelectedSpecialist
                                }
                                onNext={() => setStep('review')}
                            />
                        )}

                        {!isMobile &&
                            step === 'review' &&
                            orderedServices.length > 0 && (
                                <SelectReserve
                                    handleSaveReservation={
                                        handleSaveReservation
                                    }
                                    selectedCustomer={selectedCustomer}
                                    orderedServices={orderedServices}
                                    orderTime={orderTime}
                                    serviceDuration={serviceDuration}
                                    totalPrice={totalPrice}
                                    handleBack={handleBack}
                                />
                            )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default LeftSidePopUpNewTurn
