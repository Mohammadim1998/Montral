import { useContext, useEffect, useState } from 'react'
// styles
import './FullScreenPopUpNewServices.css'
// Funcs
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// components
import BasicServiceInformation from '../../ServicesDashboard-Components/BasicServiceInformation/BasicServiceInformation'
import PricingForPerPerson from '../../ServicesDashboard-Components/PricingForPerPerson/PricingForPerPerson'
import Portfolio from '../../ServicesDashboard-Components/Portfolio/Portfolio'
import SmallSelectBar from '../../SystemDesign/SmallSelectBar/SmallSelectBar'
import PricingAndServiceTimeDetermination from '../../ServicesDashboard-Components/PricingAndServiceTimeDetermination/PricingAndServiceTimeDetermination'
// Redux
import {
    EditSalonServiceAction,
    getSalonSpecialist,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { useDispatch } from 'react-redux'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import CloseSVg from '../../../../images/CloseSVG'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'
import { toast } from 'react-toastify'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'

const FullScreenPopUpNewServices = ({
    title,
    handleCloseFullPopUp,
    sendServiceDataHandler,
    setCategoryName,
    categoryName,
    categoryID,
    setCategoryID,
    basicServiceData,
    setBasicServiceData,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    workExamplePhoto,
    setWorkExamplePhoto,
    editedService,
    setEditService,
    emptyService,
}) => {
    const {
        salonID,
        isMobile,
        setIsOpen,
        isOpen,
        setEditedServiceCon,
        editedServiceCon,
        priceValue,
        selectedTimeValue,
        selectedPriceType,
        isEditMode,
    } = useContext(BusinessDashboard)
    const [cancelPopUp, setCancelPopUp] = useState(false)
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()
    const [errors, setErrors] = useState({
        name: '',
        serviceType: '',
        category: '',
        price: '',
    })

    useEffect(() => {
        const Data = {
            salonID,
        }
        dispatch(getSalonSpecialist(Data))
    }, [])

    const sendServiceDataHandle = async () => {
        const newErrors = {
            name: !basicServiceData.name ? lng('pleaseEnterName') : '',
            serviceType: !basicServiceData.serviceType
                ? lng('pleaseSelectType')
                : '',
            category: !categoryName ? lng('pleaseSelectCategory') : '',
            price: !priceValue ? lng('pleaseEnterPrice') : '',
        }

        setErrors(newErrors)
        const hasError = Object.values(newErrors).some((e) => e !== '')
        if (hasError) return

        if (isEditMode) {
            const updateData = {
                SalonID: salonID,
                body: {
                    name: editedServiceCon?.name,
                    description: editedServiceCon?.description,
                    ServiceID: editedServiceCon?._id,
                    serviceType: {
                        name: editedServiceCon?.serviceType?.name || '',
                        ID: editedServiceCon?.serviceType?.ID || '',
                    },
                    category: {
                        name:
                            categoryName ||
                            editedServiceCon?.category?.name ||
                            '',
                        ID: categoryID || editedServiceCon?.category?.ID || '',
                    },
                    priceData: editedServiceCon?.Price?.map((item) => ({
                        _id: item._id,
                        time:
                            String(selectedTimeValue) ||
                            String(item.time?.value),
                        price: priceValue || item.value,
                        priceType: selectedPriceType || item.type,
                    })),
                    WorkExamplePhoto: editedServiceCon?.WorkExamplePhoto,
                    ServiceEmployers: specialListTeamMembersMain,
                },
            }

            try {
                dispatch(EditSalonServiceAction(updateData))
                toast.success(
                    `${basicServiceData.name} ${lng('successfullyUpdated')}`
                )
            } catch (error) {
                console.log('update err >>>', error)
            }
        } else {
            sendServiceDataHandler()
            toast.success(
                `${basicServiceData.name} ${lng('addedToServicesList')}`
            )
        }

        handleCloseFullPopUp(true)
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        if (emptyService) {
            emptyService()
            setEditService({})
            setEditedServiceCon([])
        }
        if (isEditMode && editedService) {
            setBasicServiceData({
                name: editedService?.name || '',
                serviceType: editedService?.serviceType?.name || '',
                description: editedService?.description || '',
            })
            setCategoryName(editedService?.category?.name || '')
            setCategoryID(editedService?.category?.ID || '')
            setPricingOptionData(
                editedService?.Price || [
                    {
                        time: 0,
                        price: 0,
                        priceType: '',
                    },
                ]
            )
            setSpecialListTeamMembersMain(editedService?.ServiceEmployers)
            setWorkExamplePhoto(editedService?.WorkExamplePhoto || [])
            setEditedServiceCon(editedService)
        }
    }, [isEditMode])

    return (
        <>
            <NavHeader />
            <div
                className={`h-full overflow-y-auto mx-auto flex justify-between gap-2 relative ${isMobile ? 'w-full bg-secondary p-3 flex-col mt-[130px]' : 'px-10 mt-[150px] min-[1921px]:mt-[10%]'}`}
                id="FullScreenPopUpNewServices"
            >
                <SmallSelectBar title={title} />
                {isMobile && (
                    <div className="flex justify-between items-center">
                        <h2 className="text-[20px]">{title}</h2>
                        <div
                            className="p-1 rounded-full bg-[#F8F8F8] flex items-center justify-center scale-75 cursor-pointer"
                            onClick={() => {
                                setCancelPopUp(true)
                            }}
                        >
                            <CloseSVg />
                        </div>
                    </div>
                )}
                <div
                    className={`w-full md:w-[80%] flex flex-col ${isMobile ? '' : 'mt-24'}`}
                >
                    <div
                        className={`w-full flex items-center justify-end fixed bg-white top-[12%] left-0 pl-[-20px] z-50 ${isMobile ? 'py-4 hidden border-b-[1px] border-[#222E4466]' : ''}`}
                    >
                        <div className="flex justify-between items-center gap-5 p-5 rounded-b-xl ml-10">
                            <div
                                className="py-[6px] px-10 text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                                onClick={() => {
                                    setCancelPopUp(true)
                                }}
                            >
                                {lng('determent')}
                            </div>
                            <div
                                className="py-[6px] px-10 text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                                onClick={sendServiceDataHandle}
                            >
                                {lng('record')}
                            </div>
                        </div>
                    </div>
                    <BasicServiceInformation
                        setCategoryName={setCategoryName}
                        setCategoryID={setCategoryID}
                        basicServiceData={basicServiceData}
                        setBasicServiceData={setBasicServiceData}
                        errors={errors}
                        categoryID={categoryID}
                        isEditMode={isEditMode}
                    />
                    <PricingAndServiceTimeDetermination
                        pricingOptionData={pricingOptionData}
                        setPricingOptionData={setPricingOptionData}
                        sendServiceDataHandler={sendServiceDataHandler}
                        isEditMode={isEditMode}
                        errors={errors}
                    />
                    <Portfolio
                        workExamplePhoto={workExamplePhoto}
                        setWorkExamplePhoto={setWorkExamplePhoto}
                        isEditMode={isEditMode}
                    />
                    <PricingForPerPerson
                        pricingOptionData={pricingOptionData}
                        sendServiceDataHandler={sendServiceDataHandler}
                        setPricingOptionData={setPricingOptionData}
                        specialListTeamMembersMain={specialListTeamMembersMain}
                        setSpecialListTeamMembersMain={
                            setSpecialListTeamMembersMain
                        }
                        title={lng('advancedSettings')}
                        handleClosePopUp={handleCloseFullPopUp}
                        editedService={editedService}
                    />
                    {isMobile && (
                        <div className="flex justify-between items-center mt-10">
                            <div
                                className="py-2 px-14 text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                                onClick={() => {
                                    setCancelPopUp(true)
                                }}
                            >
                                {lng('determent')}
                            </div>
                            <div
                                className="py-2 px-14 text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                                onClick={sendServiceDataHandle}
                            >
                                {lng('record')}
                            </div>
                        </div>
                    )}
                    {/* i couldn`t give mb */}
                    <div className="my-10 w-full h-20 md:h-40"> &nbsp;</div>
                </div>
            </div>
            {cancelPopUp && (
                <FullScreenPopUp className="!bg-[#00000070]">
                    <div
                        className="w-full h-full flex justify-center items-center"
                        onClick={() =>
                            cancelPopUp ? setCancelPopUp(false) : null
                        }
                    >
                        <div
                            className="w-[500px] h-[200px] bg-white border-2 border-[#E2E2E2] rounded-[10px] flex flex-col justify-around items-center pt-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h2 className="text-[20px] text-center mx-20">
                                {lng(
                                    'yourChangesHaveNotBeenSavedAreYouSureYouWantToQuit'
                                )}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-center items-center gap-5">
                                <div
                                    className="py-2 px-8 sm:px-16 text-[16px] bg-[#004096] text-white rounded-[10px] cursor-pointer whitespace-nowrap"
                                    onClick={() => {
                                        handleCloseFullPopUp(true)
                                    }}
                                >
                                    {lng('cancelChanges')}
                                </div>
                                <div
                                    className="py-2 px-8 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-[10px] cursor-pointer"
                                    onClick={() => {
                                        setCancelPopUp(false)
                                    }}
                                >
                                    {lng('determent')}
                                </div>
                            </div>
                        </div>
                    </div>
                </FullScreenPopUp>
            )}
        </>
    )
}

export default FullScreenPopUpNewServices
