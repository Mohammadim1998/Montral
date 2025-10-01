import { useContext, useEffect, useState, useRef } from 'react'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import UploadSVG from '../../../../../../images/dashboardImages/UploadSVG'
import ArrowBottomSVG from '../../../../../../images/dashboardImages/ArrowBottomSVG'
import MultiDatePicker from '../../../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import Required from '@src/FrontHelpers/components/Public/common/Required'

const Profile = ({
    imagePreview,
    fileInputRef,
    handleFileChange,
    profileFormData,
    profileFormChangeHandler,
    setProfileFormData,
    startTime,
    endTime,
    setStartTime,
    setBirthDate,
    birthDate,
    setEndTime,
    errors,
}) => {
    const { isMobile, salonBranchState, finalData } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const paletteRef = useRef(null)
    const colorPalette = [
        { id: 1, color: '#0D47A1' },
        { id: 2, color: '#1976D2' },
        { id: 3, color: '#42A5F5' },
        { id: 4, color: '#BBDEFB' },
        { id: 5, color: '#1B5E20' },
        { id: 6, color: '#388E3C' },
        { id: 7, color: '#66BB6A' },
        { id: 8, color: '#C8E6C9' },
        { id: 9, color: '#B71C1C' },
        { id: 10, color: '#E53935' },
        { id: 11, color: '#EF5350' },
        { id: 12, color: '#FFCDD2' },
        { id: 13, color: '#E65100' },
        { id: 14, color: '#FB8C00' },
        { id: 15, color: '#FFA726' },
        { id: 16, color: '#FFE0B2' },
        { id: 17, color: '#F57F17' },
        { id: 18, color: '#FBC02D' },
        { id: 19, color: '#FFEB3B' },
        { id: 20, color: '#FFF9C4' },
        { id: 21, color: '#4A148C' },
        { id: 22, color: '#8E24AA' },
        { id: 23, color: '#BA68C8' },
        { id: 24, color: '#E1BEE7' },
        { id: 25, color: '#880E4F' },
        { id: 26, color: '#D81B60' },
        { id: 27, color: '#EC407A' },
        { id: 28, color: '#F8BBD0' },
        { id: 29, color: '#3E2723' },
        { id: 30, color: '#795548' },
        { id: 31, color: '#A1887F' },
        { id: 32, color: '#D7CCC8' },
        { id: 33, color: '#263238' },
        { id: 34, color: '#546E7A' },
        { id: 35, color: '#90A4AE' },
        { id: 36, color: '#CFD8DC' },
        { id: 37, color: '#1A237E' },
        { id: 38, color: '#3F51B5' },
        { id: 39, color: '#7986CB' },
        { id: 40, color: '#C5CAE9' },
        { id: 41, color: '#004D40' },
        { id: 42, color: '#009688' },
        { id: 43, color: '#4DB6AC' },
        { id: 44, color: '#B2DFDB' },
        { id: 45, color: '#BF360C' },
        { id: 46, color: '#FF5722' },
        { id: 47, color: '#FF8A65' },
        { id: 48, color: '#FFCCBC' },
        { id: 49, color: '#33691E' },
        { id: 50, color: '#8BC34A' },
        { id: 51, color: '#AED581' },
        { id: 52, color: '#DCEDC8' },
        { id: 53, color: '#000000' },
        { id: 54, color: '#607D8B' },
        { id: 55, color: '#B0BEC5' },
        { id: 56, color: '#DDDDDD' },
    ]
    const [isOpenPalette, setIsOpenPalette] = useState(false)
    const [selectedColor, setSelectedColor] = useState('')

    const handleFile = (e) => {
        handleFileChange()
        e.target.previousElementSibling.classList.remove('hidden')
        e.target.previousElementSibling.previousElementSibling.classList.add(
            'hidden'
        )
    }

    const handleIsOpenPalette = () => {
        setIsOpenPalette((prev) => !prev)
    }
    const handleSelectColor = (id, color) => {
        setSelectedColor(id)
        setProfileFormData({
            ...profileFormData,
            ['CalendarColor']: color,
        })
        handleIsOpenPalette()
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                paletteRef.current &&
                !paletteRef.current.contains(event.target)
            ) {
                setIsOpenPalette(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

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
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/3">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('FullName')}
                                <Required />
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
                                {lng('branch')}
                            </h3>
                            <select
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                name="branch"
                                id="branch"
                            >
                                <option value={finalData[0]?._id}>
                                    {finalData[0]?.name}
                                </option>
                                {salonBranchState?.map((branch, index) => (
                                    <option key={index} value={branch._id}>
                                        {finalData[0]?.name + (index + 1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('phoneNumber')}
                                <Required />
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
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/3">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('jobTitle')}
                                <Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...."
                                name="JobTitle"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.JobTitle}
                            />
                            {errors?.jobTitle && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.jobTitle}
                                </p>
                            )}
                        </div>
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('email')}
                                <Optional />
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
                        <div className="relative">
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('calendarColor')}
                                <Optional />
                            </h3>

                            <div className="relative">
                                <div
                                    onClick={handleIsOpenPalette}
                                    className={`flex items-center justify-between border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : ' bg-mainWhite border-[2px]'}`}
                                    type="text"
                                    placeholder={lng('hairServices')}
                                >
                                    <div
                                        className="w-[17px] h-[17px] rounded-full"
                                        style={{
                                            backgroundColor:
                                                colorPalette.find(
                                                    (item) =>
                                                        item.id ===
                                                        selectedColor
                                                )?.color || '#0D47A1',
                                        }}
                                    ></div>

                                    <div>
                                        <ArrowBottomSVG
                                            width="9"
                                            className="[&>path]:fill-[#2e2b2b] relative right-2"
                                        />
                                    </div>
                                </div>
                                {isOpenPalette ? (
                                    <ul
                                        ref={paletteRef}
                                        className="w-full absolute top-10 border cursor-pointer max-h-[225px] overflow-y-auto flex flex-wrap items-center mx-auto bg-mainWhite rounded-md drop-shadow-lg [&>li]:w-1/2 [&>li:hover]:bg-[#f5f5f5]"
                                    >
                                        {colorPalette.map((item) => (
                                            <li
                                                onClick={() =>
                                                    handleSelectColor(
                                                        item.id,
                                                        item.color
                                                    )
                                                }
                                                key={item.id}
                                            >
                                                <div
                                                    style={{
                                                        backgroundColor:
                                                            item.color,
                                                    }}
                                                    className="w-[17px] h-[17px] rounded-full my-3 mr-3 text-[12px]"
                                                ></div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </div>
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
                                {lng('PersonnelID')}
                                <Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-10 px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...............@"
                                name="PersonnelID"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.PersonnelID}
                            />
                            {errors?.personnelID && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.personnelID}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('address')}
                                <Required />
                            </h3>
                            <textarea
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto min-h-[130px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg leading-6 ${isMobile ? 'border text-[14px] py-1' : 'border-2 py-2'}`}
                                type="text"
                                placeholder="ستارخان،خیابان فرصت شیرازی،کوچه رز،پلاک 34،واحد 4"
                                name="Address"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.Address}
                            />
                            {errors?.address && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.address}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('TheStartDate')}
                                <Required />
                            </h3>
                            <MultiDatePicker
                                isSel={Math.floor(startTime)}
                                setTime={setStartTime}
                                onlyInput
                                withBorder
                                withCalendar
                                addPersonnel
                                inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-[42px]"
                            />
                        </div>
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('TheEndDate')}
                                <Optional />
                            </h3>
                            <MultiDatePicker
                                isSel={Math.floor(endTime)}
                                setTime={setEndTime}
                                onlyInput
                                withBorder
                                withCalendar
                                addPersonnel
                                inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-[42px]"
                            />
                        </div>
                    </div>
                    <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full">
                        <div>
                            <h3 className="mb-2 text-[16px] text-[#292D32]">
                                {lng('note')}
                                <Optional />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                                type="text"
                                placeholder="...."
                                name="note"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.note}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile
