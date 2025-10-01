import { useContext, useEffect, useRef, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import UploadSVG from '@src/FrontHelpers/images/dashboardImages/UploadSVG'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import moment from 'moment-jalaali'
import { toast } from 'react-toastify'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import Required from '@src/FrontHelpers/components/Public/common/Required'

const BasicProfileInformation = ({
    profileFormChangeHandler,
    profileFormData,
    setProfileFormData,
    imagePreview,
    setImagePreview,
    setCreatedAt,
    createdAt,
    errors,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const fileInputRef = useRef()

    const [Description, setDescription] = useState(0)

    const handleFileChange = () => {
        const selectedFile = fileInputRef.current.files[0]

        if (selectedFile?.type !== 'image/png' && selectedFile?.type !== 'image/jpeg' ) {
            toast.error(lng('onlyPNGAndJPEGFileAllowed'))
            return
        } else {
            if (selectedFile?.size > 102400) {
                toast.error(lng('fileSizeMustBeLessThan100KB'))
                return
            } else {
                const fileUrl = URL?.createObjectURL(selectedFile)
                setImagePreview(fileUrl)
                setProfileFormData({
                    ...profileFormData,
                    ['ProfilePic']: fileUrl,
                })
            }
        }
    }

    const handleFile = (e) => {
        handleFileChange()
        e.target.previousElementSibling.classList.remove('hidden')
        e.target.previousElementSibling.previousElementSibling.classList.add(
            'hidden'
        )
    }
    useEffect(() => {
        if (Description > 500) {
            toast.error(lng('numberOfCharactersEnteredMustBeAtLeast500'))
        }
    }, [Description])

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="basicInformation"
            >
                <div>{lng('basicInformation')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex flex-col md:flex-row items-center gap-2 text-[18px] text-[#292D32]">
                    <div
                        className="bg-[#EAF3FF] rounded-full w-20 h-20 flex justify-center items-center cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <UploadSVG
                            className={
                                profileFormData?.ProfilePic || imagePreview
                                    ? 'hidden'
                                    : ''
                            }
                        />
                        <img
                            src={
                                profileFormData?.ProfilePic
                                    ? profileFormData?.ProfilePic
                                    : imagePreview
                            }
                            alt=""
                            className={`${profileFormData?.ProfilePic || imagePreview ? '' : 'hidden'} w-full h-full rounded-full object-cover`}
                        />
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={(e) => {
                                handleFile(e)
                            }}
                            id="upload_file"
                            className="hidden"
                        />
                    </div>
                    <h3>
                        {lng('salonManagerProfile')}
                        <Optional />
                    </h3>
                </div>
                <div className="mt-5 w-full flex flex-col gap-4">
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/3">
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('FullName')}<Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...."
                                name="FullName"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.FullName}
                            />
                            {errors?.name && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('SalonName')}<Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...."
                                name="salonName"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.salonName}
                            />
                            {errors?.salonName && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.salonName}
                                </p>
                            )}
                        </div>
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('SalonOpeningDate')}
                                <Optional />
                            </h3>
                            <div
                                className={`bg-mainWhite w-full mx-auto h-[40px] rounded-lg [&>div]:!h-full [&>div]:!flex [&>div]:items-center [&>div>input]:!border-none [&>div>input]:!w-full [&>div>input]:!h-full ${isMobile ? 'text-[12px]' : '  bg-mainWhite'}`}
                            >
                                <MultiDatePicker
                                    placeholder="..../../.."
                                    isSel={moment(createdAt).valueOf()}
                                    setTime={setCreatedAt}
                                    onlyInput
                                    withBorder
                                    withCalendar
                                    addPersonnel
                                    inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-9"
                                    calendarClass="!mt-0 ml-1.5"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full mt-2">
                        <div>
                            <h3 className="mb-4 text-[18px] text-[#292D32]">
                                {lng('descriptionAboutSalon')}
                                <Required />
                            </h3>
                            <h3 className="mb-6 md:mb-2 !text-[12px] md:text-[18px] text-[#575757]">
                                {lng(
                                    'addingDescriptionWillIncreaseViewFromYourSalon'
                                )}
                            </h3>
                            <div className="relative">
                                <textarea
                                    className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto min-h-[250px] resize-none px-3 text-graySlate placeholder:text-[#808080] rounded-lg leading-6 ${isMobile ? 'border text-[14px] py-1' : 'border-2 py-2'}`}
                                    type="text"
                                    placeholder=""
                                    name="description"
                                    maxLength={500}
                                    onChange={(e) => {
                                        setDescription(e.target.value.length)
                                        profileFormChangeHandler(e)
                                    }}
                                    value={profileFormData?.description}
                                />
                                <div className="absolute left-3 bottom-2 text-[#575757]">
                                    {' '}
                                    {Description}/500
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BasicProfileInformation
