import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import AddSpecialistSVG from '../../../../../../images/dashboardImages/AddSpecialistSVG'
import AddCircleSVG from '../../../../../../images/dashboardImages/Add'
import TrashSVG from '../../../../../../images/dashboardImages/TrashSVG'
import EditFrameSVG from '../../../../../../images/dashboardImages/EditFrameSVG'
import TimeSVG from '../../../../../../images/dashboardImages/TimeSVG'
import Edit3dotSVG from '../../../../../../images/dashboardImages/Edit3dotSVG'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { EditSalonServiceAction } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const Pricing = ({
    isSalon,
    isProfilePage,
    title,
    selectedServices,
    setSelectedServices,
    handleClosePopUp,
    isSpecialist,
}) => {
    const {
        isMobile,
        finalData,
        setIsOpen,
        isOpen,
        setSelectedItemSide,
        setSelectedItemSideForRes,
        salonID,
    } = useContext(BusinessDashboard)

    const [personnel, setPersonnel] = useState({})
    const [deletePopUp, setDeletePopUp] = useState(false)
    const [flag, setFlag] = useState(true)
    const [popUpFlag, setPopUpFlag] = useState(false)
    const [selectedService, setSelectedService] = useState(
        selectedServices || []
    )
    const [editingServiceID, setEditingServiceID] = useState(null)
    const [editFields, setEditFields] = useState({
        name: '',
        time: '',
        priceType: '',
        price: '',
    })

    const dispatch = useDispatch()
    const lng = FrontLang('dashboard')

    const handleOpenFullPopUp = () => {
        setPopUpFlag(true)
        setIsOpen(!isOpen)
    }

    const handleCloseFullPopUp = () => {
        setPopUpFlag(false)
        setSelectedService([])
        setIsOpen(!isOpen)
    }

    const addSelectedService = () => {
        const isInitialEmpty = finalData[0]?.Services?.length === 0
        const noServiceSelected = selectedService.length === 0

        const newItems = selectedService.filter(
            (item) =>
                !selectedServices.some(
                    (existing) => existing.serviceID === item.serviceID
                )
        )

        const removedItems = selectedServices.filter(
            (existing) =>
                !selectedService.some(
                    (item) => item.serviceID === existing.serviceID
                )
        )

        const noChanges = newItems.length === 0 && removedItems.length === 0

        if ((isInitialEmpty || noServiceSelected) && noChanges) {
            handleClosePopUp()
            setSelectedItemSide('services')
            setSelectedItemSideForRes('services')
            return
        }

        if (removedItems.length > 0) {
            removedItems.forEach((item) => {
                toast.error(`${item.name} ${lng('deletedFromServicesList')}`)
            })
        }

        if (newItems.length > 0) {
            newItems.forEach((item) => {
                toast.success(`${item.name} ${lng('addedToServices')}`)
            })
        }

        setSelectedServices(selectedService)

        setPopUpFlag(false)
        setFlag(false)
        setIsOpen(!isOpen)
    }

    const openDeletePopUpCloseAction = (e, member) => {
        e.currentTarget.parentNode.classList.replace('flex', 'hidden')
        openDeletePopUp(member)
    }
    const openDeletePopUp = (member) => {
        setDeletePopUp(true)
        setIsOpen(!isOpen)
        setPersonnel(member)
    }

    const filterSelectedService = (e, Service) => {
        if (e.nodeName === 'INPUT') {
            const serviceExists = selectedService.some(
                (sel) => sel.serviceID === Service._id
            )

            if (serviceExists) {
                setSelectedService((prev) =>
                    prev.filter((el) => el.serviceID !== Service._id)
                )
            } else {
                setSelectedService((prev) => [
                    ...prev,
                    {
                        serviceID: Service._id,
                        name: Service.name,
                        Price: isSpecialist
                            ? {
                                  value: Service.Price[0].value,
                                  time: {
                                      value: Service.Price[0].time.value,
                                      unit: Service.Price[0].time.unit,
                                  },
                                  type: Service.Price[0].type,
                              }
                            : {
                                  _id: Service.Price[0]._id,
                                  value: Service.Price[0].value,
                                  time: {
                                      value: Service.Price[0].time.value,
                                      unit: Service.Price[0].time.unit,
                                  },
                                  type: Service.Price[0].type,
                              },
                    },
                ])
            }
        }
    }

    const handleActionPopUp = (e) => {
        if (e.currentTarget.nextElementSibling.className.includes('hidden')) {
            e.currentTarget.nextElementSibling.classList.replace(
                'hidden',
                'flex'
            )
        } else {
            e.currentTarget.nextElementSibling.classList.replace(
                'flex',
                'hidden'
            )
        }
    }

    const deletePerson = (Service) => {
        if (selectedServices.includes(Service))
            setSelectedServices(selectedServices.filter((el) => el !== Service))
        if (selectedService.includes(Service))
            setSelectedService(selectedService.filter((el) => el !== Service))
        closeDeletePopUp()
        toast.error(`${Service.name}  ${lng('deletedFromServicesList')}`)
    }
    const closeDeletePopUp = () => {
        setDeletePopUp(false)
        setIsOpen(!isOpen)
    }
    useEffect(() => {
        if (selectedServices.length == 0) setFlag(true)
    }, [selectedServices])

    return (
        <>
            <div
                onClick={() => (popUpFlag ? handleCloseFullPopUp() : null)}
                className={`${popUpFlag ? 'OverlayMori !mt-0 !z-[60]' : ''}`}
            ></div>
            <div
                onClick={() => (deletePopUp ? closeDeletePopUp() : null)}
                className={`${deletePopUp ? 'OverlayMori !mt-0 !z-[60]' : ''}`}
            ></div>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id={isSalon ? 'ListOfServices' : 'Pricing'}
            >
                <div>{title}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={`${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex justify-between items-center">
                    <h3
                        className={`text-[18px] md:text-[20px] ${isSalon ? 'invisible' : ''}`}
                    >
                        {title}
                    </h3>
                    <div
                        className="py-2 px-4 rounded-full flex items-center justify-between text-[#004097] bg-[#F3F8FF] text-[14px] cursor-pointer"
                        onClick={handleOpenFullPopUp}
                    >
                        <AddCircleSVG width="25" stroke="#004097" />
                        {lng('add')}
                    </div>
                </div>
                {selectedServices.length == 0 && flag && (
                    <div className="flex flex-col justify-center gap-5 items-center mt-5">
                        <AddSpecialistSVG />
                        <h2>{lng('StillYouDontAddAnyThing')}</h2>
                    </div>
                )}
                {selectedServices.length !== 0 && (
                    <>
                        <div className="hidden md:flex justify-between items-center gap-5 w-full [&>h3]:w-1/4 text-[#292D32] mt-10 mr-12">
                            <h3 className="mb-2 text-[12px] md:text-[16px]  mr-[70px]">
                                {lng('service')}
                            </h3>
                            <h3 className="mb-2 text-[12px] md:text-[16px]">
                                {lng('periodOfTime')}
                            </h3>
                            <h3 className="mb-2 text-[12px] md:text-[16px]">
                                {lng('pricingType')}
                            </h3>
                            <h3 className="mb-2 text-[12px] md:text-[16px]">
                                {lng('price')}
                            </h3>
                        </div>
                        {selectedServices?.map((item, index) => (
                            <div
                                className={`flex items-center justify-between pl-2 my-5 flex-col md:flex-row relative ${isMobile ? `border border-[#E5E5E5] rounded-lg ${editingServiceID === item.serviceID ? 'min-h-[170px]' : 'min-h-[120px]'} mt-8` : ''}`}
                                key={index}
                            >
                                <div
                                    className={`flex items-center gap-2 ${isMobile ? 'absolute right-4 top-4' : 'w-[30%]'}`}
                                >
                                    <span
                                        className="bg-[#FFD9D9] md:min-w-[30px] h-[30px] xl:w-[50px] xl:h-[50px] rounded-md hidden md:flex items-center justify-center cursor-pointer"
                                        onClick={() => openDeletePopUp(item)}
                                    >
                                        <TrashSVG className="[&>path]:stroke-[#E12E2E] md:scale-75 xl:scale-100" />
                                    </span>
                                    <span
                                        className="bg-[#E7F1FF] md:min-w-[30px] h-[30px] xl:w-[50px] xl:h-[50px] rounded-md hidden md:flex items-center justify-center cursor-pointer"
                                        onClick={() => {
                                            setEditingServiceID(item.serviceID)
                                            setEditFields({
                                                name: item.name,
                                                time:
                                                    item?.Price?.time?.value ||
                                                    '',
                                                priceType:
                                                    item?.Price?.type || '',
                                                price: item?.Price?.value || '',
                                            })
                                        }}
                                    >
                                        <EditFrameSVG
                                            className="[&>path]:stroke-[#004097] md:scale-75 xl:scale-100"
                                            width="25"
                                            height="25"
                                        />
                                    </span>
                                    <div className="flex items-center gap-2 whitespace-nowrap min-w-[170px] max-s:min-w-[130px]">
                                        {/* {editingServiceID === item.serviceID ? (
                                            <input
                                                type="text"
                                                className="border md:rounded-[10px] px-2 xl:py-2.5 max-xl:py-1 max-w-[180px] max-xl:text-[13px] max-lg:max-w-[130px] max-md:max-w-[180px] max-s:max-w-[130px]"
                                                value={editFields.name}
                                                onChange={(e) =>
                                                    setEditFields({
                                                        ...editFields,
                                                        name: e.target.value,
                                                    })
                                                }
                                            />
                                        ) : ( */}
                                        <span className="text-[#808080]">
                                            {item.name}
                                        </span>
                                        {/* )} */}
                                    </div>
                                </div>
                                <div
                                    className={`${isMobile ? 'flex items-center gap-2 absolute right-4 top-[70px]' : `w-1/4 ${editingServiceID === item.serviceID ? 'mr-28 max-2xl:mr-16' : 'mr-20'} whitespace-nowrap`}`}
                                >
                                    <TimeSVG className="md:hidden" />
                                    {editingServiceID === item.serviceID ? (
                                        <select
                                            className="border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 max-xl:text-[13px] bg-transparent"
                                            value={editFields.time}
                                            onChange={(e) =>
                                                setEditFields({
                                                    ...editFields,
                                                    time: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="20">
                                                {lng('20minutes')}
                                            </option>
                                            <option value="30">
                                                {lng('30minutes')}
                                            </option>
                                            <option value="40">
                                                {lng('40minutes')}
                                            </option>
                                        </select>
                                    ) : (
                                        <span className="text-[#808080]">{`${item?.Price?.time?.value} ${lng('minute')}`}</span>
                                    )}
                                </div>
                                <div
                                    className={`${isMobile ? 'bg-[#EEF5FF] px-4 py-2 rounded-full text-center text-[12px] text-primary absolute left-14 top-4' : `${editingServiceID === item.serviceID ? 'pr-2' : 'pr-10'} md:w-1/6 xl:w-1/4`}`}
                                >
                                    {editingServiceID === item.serviceID ? (
                                        <select
                                            className="md:border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 max-md:!bg-transparent max-xl:text-[13px] bg-transparent"
                                            value={editFields.priceType}
                                            onChange={(e) =>
                                                setEditFields({
                                                    ...editFields,
                                                    priceType: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="constantPrice">
                                                {lng('constantPrice')}
                                            </option>
                                            <option value="variable">
                                                {lng('variable')}
                                            </option>
                                        </select>
                                    ) : (
                                        <span className="text-[#808080]">
                                            {item?.Price?.type ===
                                            'constantPrice'
                                                ? lng('constantPrice')
                                                : lng('variable')}
                                        </span>
                                    )}
                                </div>
                                <div
                                    className={`${isMobile ? 'bg-[#F8F8F8] py-2 px-3 rounded-full scale-125 absolute left-4 top-[19px] cursor-pointer' : 'hidden'}`}
                                    onClick={(e) => handleActionPopUp(e)}
                                >
                                    <Edit3dotSVG />
                                </div>
                                <div className="action-popup w-[176px] h-[96px] bg-white rounded-lg p-1 absolute left-12 top-6 flex-col gap-1 border z-50 hidden">
                                    <div
                                        className="flex items-center gap-2 p-2 cursor-pointer rounded-xl hover:bg-[#F9F9F9]"
                                        onClick={(e) => {
                                            const actionMenu =
                                                e.currentTarget.closest(
                                                    '.action-popup'
                                                )
                                            if (actionMenu) {
                                                actionMenu.classList.replace(
                                                    'flex',
                                                    'hidden'
                                                )
                                            }
                                            setEditingServiceID(item.serviceID)
                                            setEditFields({
                                                name: item.name,
                                                time:
                                                    item?.Price?.time?.value ||
                                                    '',
                                                priceType:
                                                    item?.Price?.type || '',
                                                price: item?.Price?.value || '',
                                            })
                                        }}
                                    >
                                        <EditFrameSVG
                                            className="[&>path]:stroke-[#575757]"
                                            width="20"
                                            height="20"
                                        />
                                        <h4 className="text-[#575757]">
                                            {lng('edit')}
                                        </h4>
                                    </div>

                                    <div
                                        className="flex items-center gap-2 p-2 cursor-pointer rounded-xl hover:bg-[#F9F9F9]"
                                        onClick={(e) =>
                                            openDeletePopUpCloseAction(e, item)
                                        }
                                    >
                                        <TrashSVG className="[&>path]:stroke-[#E12E2E]" />
                                        <h4 className="text-[#E12E2E]">
                                            {lng('delete')}
                                        </h4>
                                    </div>
                                </div>
                                <div
                                    className={`flex items-center justify-between  ${isMobile ? 'absolute left-4 top-[70px] flex-row-reverse gap-2' : `${editingServiceID === item.serviceID ? 'max-lg:pr-2 pr-14' : 'pr-14'} w-1/4 gap-2`}`}
                                >
                                    <span className="text-[#004096]">
                                        {lng('Toman')}
                                    </span>
                                    {editingServiceID === item.serviceID ? (
                                        <input
                                            type="number"
                                            className="border rounded md:rounded-[10px] px-2 py-1 xl:py-2.5 w-[100px] max-lg:text-[13px]"
                                            value={editFields.price}
                                            onChange={(e) =>
                                                setEditFields({
                                                    ...editFields,
                                                    price: e.target.value,
                                                })
                                            }
                                        />
                                    ) : (
                                        <span className="text-[#808080]">
                                            {new Intl.NumberFormat(
                                                'fa-IR'
                                            ).format(item?.Price?.value)}
                                        </span>
                                    )}
                                </div>
                                {editingServiceID === item.serviceID && (
                                    <div className="flex gap-3 items-center justify-center h-11 xl:h-16 absolute -bottom-14 xl:-bottom-[70px] z-[30] max-md:bottom-2 bg-white w-full">
                                        <button
                                            className="bg-primary text-white px-4 py-1 rounded-[6px]"
                                            onClick={async () => {
                                                const DATA = {
                                                    body: {
                                                        name: editFields.name,
                                                        ServiceID:
                                                            item.serviceID,
                                                        priceData: [
                                                            isSpecialist
                                                                ? {
                                                                      time: editFields.time,
                                                                      price: editFields.price,
                                                                      priceType:
                                                                          editFields.priceType,
                                                                  }
                                                                : {
                                                                      _id: item
                                                                          .Price
                                                                          ._id,
                                                                      time: editFields.time,
                                                                      price: editFields.price,
                                                                      priceType:
                                                                          editFields.priceType,
                                                                  },
                                                        ],
                                                    },
                                                    SalonID: salonID,
                                                }
                                                try {
                                                    await dispatch(
                                                        EditSalonServiceAction(
                                                            DATA
                                                        )
                                                    )

                                                    setSelectedServices(
                                                        (prevServices) =>
                                                            prevServices.map(
                                                                (service) =>
                                                                    service.serviceID ===
                                                                    item.serviceID
                                                                        ? {
                                                                              ...service,
                                                                              name: editFields.name,
                                                                              Price: {
                                                                                  ...service.Price,
                                                                                  value: editFields.price,
                                                                                  time: {
                                                                                      value: editFields.time,
                                                                                      unit: 'min',
                                                                                  },
                                                                                  type: editFields.priceType,
                                                                              },
                                                                          }
                                                                        : service
                                                            )
                                                    )

                                                    toast.success(
                                                        lng(
                                                            'serviceUpdatedSuccessfully'
                                                        )
                                                    )
                                                    setEditingServiceID(null)
                                                } catch (err) {
                                                    toast.error(lng('err'))
                                                }
                                            }}
                                        >
                                            {lng('save')}
                                        </button>
                                        <button
                                            className="border px-4 py-1 rounded-[6px] bg-white"
                                            onClick={() =>
                                                setEditingServiceID(null)
                                            }
                                        >
                                            {lng('cancellation')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                        {editingServiceID && <div className="h-5"></div>}
                    </>
                )}
            </div>

            {popUpFlag && (
                <div className="fixed z-[70] bg-mainWhite w-[90%] max-h-[500px] md:w-[30%] top-[20%] md:left-[35%] rounded-[20px] p-5">
                    <h3 className="text-[20px] text-center text-[#292D32] mb-5">
                        {lng('selectYourServices')}
                    </h3>
                    {finalData[0]?.Services?.length == 0 && (
                        <div className="flex flex-col justify-center gap-5 items-center">
                            <AddSpecialistSVG />
                            <h2>{lng('StillYouDontAddServices')}</h2>
                        </div>
                    )}
                    <div className="overflow-y-auto max-h-[300px]">
                        {finalData[0]?.Services &&
                            finalData[0]?.Services?.map((item, index) => (
                                <label
                                    className="flex items-center justify-between p-2 hover:bg-[#F6F6F6] rounded-lg my-2"
                                    key={index}
                                    htmlFor={index}
                                    onClick={(e) =>
                                        filterSelectedService(e.target, item)
                                    }
                                >
                                    <span>{item.name}</span>
                                    <input
                                        type="checkbox"
                                        id={index}
                                        className="scale-125"
                                        defaultChecked={selectedServices.find(
                                            (sel) =>
                                                sel.serviceID == item._id
                                                    ? true
                                                    : false
                                        )}
                                    />
                                </label>
                            ))}
                    </div>
                    <div className="flex justify-between items-center mt-5 gap-5">
                        <div
                            className="py-2 w-1/2 text-center bg-[#004096] text-white rounded-xl cursor-pointer"
                            onClick={addSelectedService}
                        >
                            {lng('add')}
                        </div>
                        <div
                            className="py-2 w-1/2 text-center border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                            onClick={handleCloseFullPopUp}
                        >
                            {lng('determent')}
                        </div>
                    </div>
                </div>
            )}
            {deletePopUp && (
                <div className="fixed z-[70] top-0 left-0 h-full w-full">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="w-[500px] h-[300px] bg-white border-2 border-[#E2E2E2] rounded-lg flex flex-col justify-around items-center pt-2">
                            <TrashSVG className="[&>path]:stroke-[#E12E2E] scale-[300%]" />
                            <h2 className="text-[22px] text-center">
                                {lng('isDelete')} {personnel.name}{' '}
                                {lng('areYouSure')}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-between items-center gap-5">
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] bg-[#004096] text-white rounded-lg cursor-pointer"
                                    onClick={() => deletePerson(personnel)}
                                >
                                    {lng('yes')}
                                </div>
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-lg cursor-pointer"
                                    onClick={closeDeletePopUp}
                                >
                                    {lng('no')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Pricing
