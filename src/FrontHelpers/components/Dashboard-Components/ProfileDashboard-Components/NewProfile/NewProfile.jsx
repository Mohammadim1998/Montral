import { useContext, useState } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import BasicProfileInformation from '../BasicProfileInformation/BasicProfileInformation'
import WorkingHoursSettings from '../WorkingHoursSettings/WorkingHoursSettings'
import AddressLocation from '../AddressLocation/AddressLocation'
import SalonImages from '../SalonImages/SalonImages'
import SalonProperties from '../SalonProperties/SalonProperties'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'
import SmallSelectBar from '../../SystemDesign/SmallSelectBar/SmallSelectBar'
import CloseSVg from '../../../../images/CloseSVG'
import Pricing from '../../PersonnelDashboard-Components/PupUpNewMembership/ProfileWrapper/Pricing/Pricing'
import PricingForPerPerson from '../../ServicesDashboard-Components/PricingForPerPerson/PricingForPerPerson'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'

const NewProfile = ({
    handlePopUp,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    SalonPictures,
    setSalonPictures,
    selectedServices,
    setSelectedServices,
    profileFormData,
    setProfileFormData,
    imagePreview,
    setImagePreview,
    setCreatedAt,
    createdAt,
    selectedSalon,
    postProfileHandler,
    errors
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [cancelPopUp, setCancelPopUp] = useState(false)
    const profileFormChangeHandler = (e) => {
        const { name, value } = e.target
        setProfileFormData({ ...profileFormData, [name]: value })
    }

    return (
        <>
            <NavHeader />
            <div
                className={`h-full overflow-y-auto mx-auto flex justify-between gap-2 ${isMobile ? 'w-full bg-secondary p-3 flex-col mt-[140px]' : 'px-10 pb-10 mt-[150px] min-[1921px]:mt-[10%]'}`}
                id="FullScreenPopUpNewServices"
            >
                <SmallSelectBar title={lng('registerYourProfile')} profile />
                {isMobile && (
                    <div className="flex justify-between items-center">
                        <h2 className="text-[20px]">
                            {lng('registerYourProfile')}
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
                                className="h-[38px] w-[125px] flex items-center justify-center text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                                onClick={postProfileHandler}
                            >
                                {lng('record')}
                            </div>
                            <div
                                className="h-[38px] w-[125px] flex items-center justify-center text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                                onClick={() => {
                                    setCancelPopUp(true)
                                }}
                            >
                                {lng('determent')}
                            </div>
                        </div>
                    </div>

                    <BasicProfileInformation
                        profileFormChangeHandler={profileFormChangeHandler}
                        profileFormData={profileFormData}
                        setProfileFormData={setProfileFormData}
                        imagePreview={imagePreview}
                        setImagePreview={setImagePreview}
                        setCreatedAt={setCreatedAt}
                        createdAt={createdAt}
                        errors={errors}
                    />
                    <WorkingHoursSettings
                        isProfilePage
                        selectedSalon={selectedSalon}
                        profileFormChangeHandler={profileFormChangeHandler}
                    />
                    <AddressLocation
                        profileFormData={profileFormData}
                        profileFormChangeHandler={profileFormChangeHandler}
                        errors={errors}
                    />
                    <SalonImages
                        SalonPictures={SalonPictures}
                        setSalonPictures={setSalonPictures}
                    />
                    <SalonProperties />
                    <Pricing
                        title={lng('ListOfServices')}
                        isSalon
                        isProfilePage
                        selectedServices={selectedServices}
                        setSelectedServices={setSelectedServices}
                        handleClosePopUp={handlePopUp}
                    />
                    <PricingForPerPerson
                        isSalon
                        isProfilePage
                        handleClosePopUp={handlePopUp}
                        specialListTeamMembersMain={specialListTeamMembersMain}
                        setSpecialListTeamMembersMain={
                            setSpecialListTeamMembersMain
                        }
                        title={lng(
                            'showPersonnelInProfileWillIncreaseYourCredibilityAndUserTrust'
                        )}
                    />

                    {isMobile && (
                        <div className="flex justify-between items-center mt-10">
                            <div
                                className="h-[42px] w-[150px] flex items-center justify-center text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                                onClick={() => {
                                    setCancelPopUp(true)
                                }}
                            >
                                {lng('determent')}
                            </div>
                            <div
                                className="h-[42px] w-[150px] flex items-center justify-center text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                                onClick={postProfileHandler}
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
                                    onClick={handlePopUp}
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

export default NewProfile
