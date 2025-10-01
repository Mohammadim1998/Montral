import { useContext, useRef, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'
import SmallSelectBar from '../../SystemDesign/SmallSelectBar/SmallSelectBar'
import ClientProfile from './ClientProfile/ClientProfile'
import ClientAddress from './ClientAddress/ClientAddress'
import EmergencyPhoneNumbers from './EmergencyPhoneNumber/EmergencyPhoneNumber'
import {
    getSalonCRM,
    salonAddCustomerAction,
    salonEditCustomerAction,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { useDispatch } from 'react-redux'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import CloseSVg from '@src/FrontHelpers/images/CloseSVG'
import { toast } from 'react-toastify'

const NewCustomerPopUp = ({ ClosePopUpHandler, selectedCustomer, isEdit }) => {
    const { isMobile, salonID } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [cancelPopUp, setCancelPopUp] = useState(false)
    const [profileFormData, setProfileFormData] = useState({
        FullName: selectedCustomer?.FullName || '',
        Email: selectedCustomer?.email || '',
        PhoneNumber: selectedCustomer?.PhoneNumber || '',
        ProfilePicUrl: selectedCustomer?.ProfilePicUrl || '',
        Address: selectedCustomer?.Address || '',
        EmergencyPhoneNumber: selectedCustomer?.EmergencyPhoneNumber || '',
    })
    const [errors, setErrors] = useState({
        name: '',
        phoneNumber: '',
    })
    const [birthDate, setBirthDate] = useState(
        selectedCustomer?.birthDate || ''
    )
    const [imagePreview, setImagePreview] = useState('')
    const [selectedImage, setSelectedImage] = useState(null)
    const fileInputRef = useRef()
    const dispatch = useDispatch()
    const {
        FullName,
        Email,
        PhoneNumber,
        Address,
        ProfilePicUrl,
        EmergencyPhoneNumber,
    } = profileFormData

    const profileFormChangeHandler = (e) => {
        const { name, value } = e.target
        setProfileFormData({ ...profileFormData, [name]: value })
    }

    const handleFileChange = () => {
        const selectedFile = fileInputRef.current.files[0]
        setSelectedImage(selectedFile)

        const fileUrl = URL?.createObjectURL(selectedFile)
        setImagePreview(fileUrl)
        setProfileFormData({ ...profileFormData, ['ProfilePicUrl']: fileUrl })
    }

    const handlePost = async () => {
        const newErrors = {
            name: !FullName ? lng('pleaseEnterFullName') : '',
            phoneNumber: !PhoneNumber ? lng('pleaseEnterPhoneNumber') : '',
        }

        setErrors(newErrors)

        const hasError = Object.values(newErrors).some((e) => e !== '')
        if (hasError) return

        const bodyData = {
            FullName,
            PhoneNumber,
        }

        if (Email?.trim()) bodyData.email = Email
        if (Address?.trim()) bodyData.Address = Address
        if (String(birthDate).trim()) bodyData.birthDate = birthDate
        if (EmergencyPhoneNumber?.trim())
            bodyData.EmergencyPhoneNumber = EmergencyPhoneNumber
        if (ProfilePicUrl?.trim()) bodyData.profilePic = ProfilePicUrl

        const Data = {
            body: bodyData,
            salonID,
            userID: selectedCustomer?._id || '',
        }

        if (isEdit) {
            await dispatch(salonEditCustomerAction(Data))
        } else {
            await dispatch(salonAddCustomerAction(Data))
        }

        dispatch(getSalonCRM(Data))
        ClosePopUpHandler()
        toast.success(
            `${FullName} ${isEdit ? lng('updatedCustomer') : lng('addedToCustomer')}`
        )
    }
    return (
        <>
            <NavHeader />
            <div
                className={`h-full overflow-y-auto mx-auto flex justify-between gap-2 ${isMobile ? 'w-full bg-secondary p-3 flex-col mt-[140px]' : 'px-10 pb-10 mt-[150px] min-[1921px]:mt-[10%]'}`}
                id="FullScreenPopUpNewMember"
            >
                <SmallSelectBar
                    title={isEdit ? lng('editClient') : lng('addNewClient')}
                    client={true}
                />
                {isMobile && (
                    <div className="flex justify-between items-center">
                        <h2 className="text-[20px]">
                            {isEdit ? lng('editClient') : lng('addNewClient')}
                        </h2>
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
                                onClick={handlePost}
                            >
                                {lng('record')}
                            </div>
                        </div>
                    </div>
                    <div className="flex-col space-y-8">
                        <ClientProfile
                            profileFormChangeHandler={profileFormChangeHandler}
                            profileFormData={profileFormData}
                            imagePreview={imagePreview}
                            fileInputRef={fileInputRef}
                            handleFileChange={handleFileChange}
                            errors={errors}
                            setBirthDate={setBirthDate}
                            birthDate={birthDate}
                        />
                        <ClientAddress
                            profileFormData={profileFormData}
                            profileFormChangeHandler={profileFormChangeHandler}
                            errors={errors}
                        />
                        <EmergencyPhoneNumbers
                            profileFormData={profileFormData}
                            profileFormChangeHandler={profileFormChangeHandler}
                        />
                        {/* i couldn`t give mb */}
                        <div className="my-10 w-full h-20 hidden md:block md:h-40">
                            &nbsp;
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center mb-32 gap-5 md:hidden">
                    <div
                        className="py-[6px] px-14 text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                        onClick={() => {
                            setCancelPopUp(true)
                        }}
                    >
                        {lng('determent')}
                    </div>
                    <div
                        className="py-[6px] px-14 text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                        onClick={handlePost}
                    >
                        {lng('record')}
                    </div>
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
                                    onClick={ClosePopUpHandler}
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

export default NewCustomerPopUp
