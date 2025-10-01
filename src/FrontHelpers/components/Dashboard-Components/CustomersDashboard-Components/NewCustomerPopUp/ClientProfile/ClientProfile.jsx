import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import UploadSVG from '@src/FrontHelpers/images/dashboardImages/UploadSVG'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import Required from '@src/FrontHelpers/components/Public/common/Required'
import MultiDatePicker from '@src/FrontHelpers/components/Public/TimePicker/MultiDatePicker/MultiDatePicker'

const ClientProfile = ({
    imagePreview,
    fileInputRef,
    handleFileChange,
    profileFormData,
    profileFormChangeHandler,
    errors,
    setBirthDate,
    birthDate,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const handleFile = (e) => {
        handleFileChange()
        e.target.previousElementSibling.classList.remove('hidden')
        e.target.previousElementSibling.previousElementSibling.classList.add(
            'hidden'
        )
    }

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
                className={`${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex flex-col md:flex-row items-center gap-2 text-[18px] text-[#292D32]">
                    <div
                        className="bg-[#EAF3FF] rounded-full w-20 h-20 flex justify-center items-center cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <UploadSVG
                            className={
                                profileFormData?.ProfilePicUrl ? 'hidden' : ''
                            }
                        />
                        <img
                            src={
                                profileFormData?.ProfilePicUrl
                                    ? profileFormData?.ProfilePicUrl
                                    : imagePreview
                            }
                            alt=""
                            className={`${profileFormData?.ProfilePicUrl ? '' : 'hidden'} w-full h-full rounded-full object-cover`}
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
                        {lng('addProfileImage')}
                        <Optional />
                    </h3>
                </div>
                <div className="mt-5 w-full flex flex-col gap-4">
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('FullName')} <Required />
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
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('phoneNumber')} <Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...."
                                name="PhoneNumber"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.PhoneNumber}
                            />
                            {errors?.phoneNumber && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.phoneNumber}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('birthDate')}
                                <Optional />
                            </h3>
                            <div>
                                <MultiDatePicker
                                    isSel={Math.floor(birthDate)}
                                    setTime={setBirthDate}
                                    onlyInput
                                    withBorder
                                    withCalendar
                                    addPersonnel
                                    isForty
                                    birthDate
                                    inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-9"
                                />
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('email')} <Optional />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : ' bg-mainWhite border-[2px]'}`}
                                type="email"
                                placeholder="...."
                                name="Email"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.Email}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ClientProfile
