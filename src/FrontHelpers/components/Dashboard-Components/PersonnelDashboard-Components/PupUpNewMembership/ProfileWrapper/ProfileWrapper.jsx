import { useContext, useRef, useState } from 'react'
import Profile from './Profile/Profile'
import Portfolio from './Portfolio/Portfolio'
import AdvanceSettings from './AdvanceSettings/AdvanceSettings'
import Pricing from './Pricing/Pricing'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'

const ProfileWrapper = ({
    selectedPerssonel,
    selectedServices,
    setSelectedServices,
    imagePreview,
    fileInputRef,
    startTime,
    setStartTime,
    EndTime,
    setBirthDate,
    birthDate,
    setEndTime,
    handleFileChange,
    profileFormData,
    setProfileFormData,
    handleClosePopUp,
    errors,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const [selectCat, setSelectCat] = useState('')
    const lng = FrontLang('dashboard')

    const [workExamplePhoto, setWorkExamplePhoto] = useState('')
    let workExampleInputRef = useRef()
    const profileFormChangeHandler = (e) => {
        const { name, value } = e.target
        setProfileFormData({ ...profileFormData, [name]: value })
    }

    return (
        <div className={`flex-col space-y-8 ${isMobile ? '' : ''}`}>
            <Profile
                profileFormChangeHandler={profileFormChangeHandler}
                setProfileFormData={setProfileFormData}
                profileFormData={profileFormData}
                imagePreview={imagePreview}
                fileInputRef={fileInputRef}
                handleFileChange={handleFileChange}
                startTime={startTime}
                setStartTime={setStartTime}
                setBirthDate={setBirthDate}
                birthDate={birthDate}
                endTime={EndTime}
                setEndTime={setEndTime}
                errors={errors}
            />
            <Pricing
                title={lng('pricingAndServiceTimeDetermination')}
                setProfileFormData={setProfileFormData}
                profileFormData={profileFormData}
                profileFormChangeHandler={profileFormChangeHandler}
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                handleClosePopUp={handleClosePopUp}
                selectedPerssonel={selectedPerssonel}
                isSpecialist={true}
            />
            <Portfolio
                setProfileFormData={setProfileFormData}
                profileFormData={profileFormData}
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                selectCat={selectCat}
                setSelectCat={setSelectCat}
                workExamplePhoto={workExamplePhoto}
                setWorkExamplePhoto={setWorkExamplePhoto}
                workExampleInputRef={workExampleInputRef}
                selectedPerssonel={selectedPerssonel}
            />
            <AdvanceSettings
                profileFormChangeHandler={profileFormChangeHandler}
                selectedPerssonel={selectedPerssonel}
            />
            {/* i couldn`t give mb */}
            <div className="my-10 w-full h-20 hidden md:block md:h-40">
                &nbsp;
            </div>
        </div>
    )
}

export default ProfileWrapper
