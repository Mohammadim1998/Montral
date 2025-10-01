import { useRef, useState, useContext, useEffect } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import '../../../ServicesDashboard-Components/FullScreenPopUpNewServices/FullScreenPopUpNewServices.css'
import ProfileWrapper from '../ProfileWrapper/ProfileWrapper'
import { useDispatch } from 'react-redux'
import {
    editSpecialListMember,
    salonAddSpecialist,
} from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import SmallSelectBar from '../../../SystemDesign/SmallSelectBar/SmallSelectBar'
import CloseSVg from '../../../../../images/CloseSVG'
import NavHeader from '../../../HeaderDashboard-Components/NavHeader/NavHeader'
import { toast } from 'react-toastify'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'

const PopUpNewMembershipWrapper = ({
    handleOpenPopUp,
    handleClosePopUp,
    title,
    isEditPersonnel,
    selectedPerssonel,
    isOpenPopUp,
}) => {
    const { salonID, isMobile, setIsOpen } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [cancelPopUp, setCancelPopUp] = useState(false)
    const [selectedServices, setSelectedServices] = useState(
        (selectedPerssonel?.Services || []).map(({ _id, ...rest }) => rest)
    )

    const [profileFormData, setProfileFormData] = useState({
        FullName: '' || selectedPerssonel?.FullName,
        Email: '' || selectedPerssonel?.Email,
        PhoneNumber: '' || selectedPerssonel?.PhoneNumber,
        ProfilePicUrl: '' || selectedPerssonel?.ProfilePicUrl,
        CalendarColor: '#0D47A1' || selectedPerssonel?.CalendarColor,
        JobTitle: '' || selectedPerssonel?.JobTitle,
        PersonnelID: '' || selectedPerssonel?.PersonnelID,
        Address: '' || selectedPerssonel?.Address,
        Note: '' || selectedPerssonel?.Note,
        Settings: {} || selectedPerssonel?.Settings,
        WorkExamplePhoto: selectedPerssonel?.WorkExamplePhoto || [],
    })

    const [StartTime, setStartTime] = useState(
        selectedPerssonel?.StartTime || new Date().getTime()
    )
    const [birthDate, setBirthDate] = useState(
        selectedPerssonel?.birthDate || ''
    )
    const [EndTime, setEndTime] = useState(
        selectedPerssonel?.EndTime || new Date().getTime()
    )
    const [selectedItemMenubar, setSelectedItemMenubar] = useState('پروفایل')
    const [selectedImage, setSelectedImage] = useState(null)
    const [imagePreview, setImagePreview] = useState('')
    const [errors, setErrors] = useState({
        name: '',
        personnelID: '',
        phoneNumber: '',
        jobTitle: '',
        address: '',
    })
    const {
        FullName,
        Email,
        PhoneNumber,
        ProfilePicUrl,
        CalendarColor,
        JobTitle,
        PersonnelID,
        Address,
        Note,
        Settings,
        WorkExamplePhoto,
    } = profileFormData

    const dispatch = useDispatch()

  const postPersonnelHandler = () => {
    const Data = {
        body: {
            FullName,
            Email,
            PhoneNumber,
            ProfilePicUrl,
            CalendarColor,
            JobTitle,
            PersonnelID,
            Address,
            Note,
            StartTime,
            EndTime,
            Settings: { ...Settings }, 
            WorkExamplePhoto,
            Services: selectedServices,
        },
        salonID,
    }

    if (String(birthDate).trim()) {
        Data.body.birthDate = birthDate
    }

    if (typeof Data.body.Settings?.commission === 'string') {
        Data.body.Settings.commission = Number(Data.body.Settings.commission)
    }

    return dispatch(salonAddSpecialist(Data))
}

    const sendEditFormData = async () => {
        const Data = {
            body: {
                FullName,
                Email,
                PhoneNumber,
                ProfilePicUrl,
                CalendarColor,
                JobTitle,
                PersonnelID,
                Address,
                Note,
                StartTime,
                EndTime,
                Settings,
                WorkExamplePhoto,
                Services: selectedServices,
            },
            salonID,
            specialistID: selectedPerssonel?._id,
        }
        if (String(birthDate).trim()) Data.body.birthDate = birthDate

        try {
            await dispatch(editSpecialListMember(Data))
            toast.success(
                `${lng('changes')} ${profileFormData.FullName} ${lng('done')}`
            )
            setIsOpen(false)
            handleOpenPopUp()
        } catch (error) {
            console.log({ error })
        }
    }

    const fileInputRef = useRef()
    const handleFileChange = () => {
        const selectedFile = fileInputRef.current.files[0]
        setSelectedImage(selectedFile)

        const fileUrl = URL?.createObjectURL(selectedFile)
        setImagePreview(fileUrl)
        setProfileFormData({ ...profileFormData, ['ProfilePicUrl']: fileUrl })
    }

    const isFormValid = () => {
        return (
            profileFormData.FullName &&
            profileFormData.PersonnelID &&
            profileFormData.PhoneNumber &&
            profileFormData.JobTitle &&
            profileFormData.Address
        )
    }

   const handlePost = async () => {
    if (isEditPersonnel && isFormValid()) {
        try {
            await sendEditFormData()
        } catch (error) {
            console.log('Edit operation failed:', error)
        }
    } else {
        const newErrors = {
            name: !FullName ? lng('pleaseEnterFullName') : '',
            personnelID: !PersonnelID ? lng('pleaseEnterPersonnelID') : '',
            phoneNumber: !PhoneNumber ? lng('pleaseEnterPhoneNumber') : '',
            jobTitle: !JobTitle ? lng('pleaseEnterJobTitle') : '',
            address: !Address ? lng('pleaseEnterAddress') : '',
        }

        setErrors(newErrors)

        const hasError = Object.values(newErrors).some((e) => e !== '')
        if (hasError) return

        try {
            await postPersonnelHandler()
            toast.success(`${profileFormData.FullName} ${lng('addedToPersonnel')}`)
            handleOpenPopUp()
        } catch (error) {
            // toast خطا قبلاً در action نمایش داده شده
            console.log('Add operation failed:', error)
        }
    }
}

    const ClosePopUpHandler = () => {
        handleClosePopUp()
    }

    return (
        <>
            <NavHeader isOpenPopUp={isOpenPopUp} />
            <div
                className={`h-full overflow-y-auto mx-auto flex justify-between gap-2 ${isMobile ? 'w-full bg-secondary p-3 flex-col mt-[140px]' : 'px-10 pb-10 mt-[150px] min-[1921px]:mt-[10%]'}`}
                id="FullScreenPopUpNewMember"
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
                    className={`w-full flex flex-col ${isMobile ? '' : 'mt-24 !w-[80%]'}`}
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
                    {selectedItemMenubar === 'پروفایل' && (
                        <ProfileWrapper
                            selectedPerssonel={selectedPerssonel}
                            setSelectedServices={setSelectedServices}
                            selectedServices={selectedServices}
                            setProfileFormData={setProfileFormData}
                            profileFormData={profileFormData}
                            imagePreview={imagePreview}
                            fileInputRef={fileInputRef}
                            handleFileChange={handleFileChange}
                            startTime={StartTime}
                            setStartTime={setStartTime}
                            setBirthDate={setBirthDate}
                            birthDate={birthDate}
                            EndTime={EndTime}
                            setEndTime={setEndTime}
                            handleClosePopUp={ClosePopUpHandler}
                            errors={errors}
                        />
                    )}
                </div>
                <div className="flex justify-between items-center mb-40 gap-5 md:hidden">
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

export default PopUpNewMembershipWrapper
