import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import NewProfile from './NewProfile/NewProfile'
import DonePopUp from './DonePopUp/DonePopUp'
import UnDonePopUp from './UnDonePopUp/UnDonePopUp'
import ClockSVG from '../../../images/dashboardImages/ClockSVG'
import SalonPreview from '../../../images/dashboardImages/SalonPreview.png'
import VerifySVG from '../../../images/dashboardImages/VerifySVG'
import Salon from '../../../images/clientImages/PNGImages/Salon.png'
import StarSVG from '../../../images/clientImages/SVGImages/StarSVG'
import SalonLocationSVG from '../../../images/clientImages/SVGImages/SalonLocationSVG'
import FullScreenPopUp from '../../Public/FullScreenPopUp/FullScreenPopUp'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import AddSVG from '../../../images/dashboardImages/AddSVG'
import EditFrameSVG from '../../../images/dashboardImages/EditFrameSVG'
import TrashSVG from '../../../images/dashboardImages/TrashSVG'
import {
    deleteSalonProfileAction,
    EditSalonProfileAction,
    getSalonProfilesAction,
} from '../../../redux/UserPanel/Salon/SalonUserPanelAction'

const ProfileDashboard = ({
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
}) => {
    const {
        isMobile,
        salonID,
        MainSalonProperties,
        MainSalonBenefits,
        setMainSalonProperties,
        setMainSalonBenefits,
        isEditProfile,
    } = useContext(BusinessDashboard)
    const [salon, setSalon] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [flag, setFlag] = useState(false)
    const [isDone, setIsDone] = useState(false)
    const [isUnDone, setIsUnDone] = useState(false)
    const [DeletePopUp, setDeletePopUp] = useState(false)
    const [Profiles, setProfiles] = useState([])
    const lng = FrontLang('dashboard')

    const categories = [
        lng('hairColor'),
        lng('skin'),
        lng('shortness'),
        lng('nail'),
    ]
    const handleDonePage = () => {
        setIsDone(!isDone)
    }
    const handleUnDonePage = () => {
        setIsUnDone(!isUnDone)
    }
    const [selectedSalon, setSelectedSalon] = useState({})
    const [selectedServices, setSelectedServices] = useState([])
    const [SalonPictures, setSalonPictures] = useState(
        selectedSalon?.SalonPictures || []
    )
    const [createdAt, setCreatedAt] = useState(selectedSalon?.createdAt || '')
    const [profileFormData, setProfileFormData] = useState({
        ProfilePic: '' || selectedSalon?.ProfilePic,
        FullName: '' || selectedSalon?.FullName,
        salonName: '' || selectedSalon?.salonName,
        description: '' || selectedSalon?.description,
        SalonWorkingDays: [] || selectedSalon?.SalonWorkingDays,
        LocationMetrix: null || selectedSalon?.LocationMetrix,
        City: {} || selectedSalon?.City,
        Street: '' || selectedSalon?.Street,
        isStreetPublic: true || selectedSalon?.isStreetPublic,
        Plate: '' || selectedSalon?.Plate,
        isPlatePublic: true || selectedSalon?.isPlatePublic,
    })
    const [errors, setErrors] = useState({
        name: '',
        salonName: '',
        city: '',
        street: '',
        plate: '',
    })

    const [imagePreview, setImagePreview] = useState('')
    const {
        ProfilePic,
        FullName,
        salonName,
        description,
        SalonWorkingDays,
        LocationMetrix,
        City,
        Street,
        isStreetPublic,
        Plate,
        isPlatePublic,
    } = profileFormData

    const handlePopUp = () => {
        setFlag(!flag)
        setProfileFormData({})
        setImagePreview('')
        setMainSalonProperties([])
        setMainSalonBenefits([])
        setSelectedServices([])
        setSpecialListTeamMembersMain([])
        setCreatedAt('')
        setSalonPictures([])
        setErrors({
            name: '',
            salonName: '',
            city: '',
            street: '',
            plate: '',
        })
    }

    const handleOpenPopUp = () => {
        setFlag(true)
    }
    const dispatch = useDispatch()

    const Data = {
        salonId: salonID,
        body: {
            ProfilePic,
            FullName,
            salonName,
            createdAt,
            description,
            SalonWorkingDays,
            SalonPictures,
            LocationMetrix,
            City,
            Street,
            isStreetPublic,
            Plate,
            isPlatePublic,
            specialistIds: specialListTeamMembersMain,
            servicesIds: selectedServices,
            SalonFeatures: MainSalonProperties,
            SalonBenefits: MainSalonBenefits,
        },
    }
    const postProfileHandler = () => {
        const newErrors = {
            name: !FullName ? lng('pleaseEnterFullName') : '',
            salonName: !salonName ? lng('pleaseEnterSalonName') : '',
            city:
                Object.keys(City || {}).length === 0
                    ? lng('pleaseEnterCity')
                    : '',
            street: !Street ? lng('pleaseEnterStreet') : '',
            plate: !Plate ? lng('pleaseEnterPlate') : '',
        }

        setErrors(newErrors)

        const hasError = Object.values(newErrors).some((e) => e !== '')
        if (hasError) return

        dispatch(EditSalonProfileAction(Data))
            .then(() => {
                handleDonePage()
                handlePopUp()
                getProfiles()
            })
            .catch(() => {
                handleUnDonePage()
                handlePopUp()
            })
        console.log(Data, 'data')
    }

    const getProfiles = () => {
        if (!salonID) return
        const DATA = {
            salonId: salonID,
        }
        dispatch(getSalonProfilesAction(DATA))
    }

    useEffect(() => {
        getProfiles()
    }, [salonID])

    const salonProfiles = useSelector(
        (state) => state.SalonUserPanelReducer?.Profiles
    )
    useEffect(() => {
        if (salonProfiles.length !== 0) setProfiles(salonProfiles)
    }, [salonProfiles])
    useEffect(() => {
        if (Profiles !== 0) setIsLoading(true)
    }, [Profiles])

    const closeDeletePopUp = () => {
        setDeletePopUp(false)
    }

    const deleteSalon = async (salon) => {
        const DATA = {
            salonId: salon._id,
        }
        try {
            await dispatch(deleteSalonProfileAction(DATA))
            setProfiles((prevProfiles) =>
                prevProfiles.filter((el) => el._id !== salon._id)
            )
            toast.error(lng('thisProfileDeletedFromYourList'))
        } catch (error) {
            toast.error(lng('errorDeletingProfile'))
        }
        closeDeletePopUp()
    }

    const editSalon = (salon) => {
        setSelectedSalon(salon)
        setProfileFormData({
            ProfilePic: salon?.ProfilePic || '',
            FullName: salon?.PublicOwnerName || '',
            salonName: salon?.name || '',
            description: salon?.description || '',
            SalonWorkingDays: salon?.SalonWorkingDays || [],
            LocationMetrix: salon?.LocationData?.LocationMetrix || null,
            City: salon?.LocationData?.City || {},
            Street: salon?.LocationData?.Street || '',
            isStreetPublic: salon?.LocationData?.isStreetPublic || true,
            Plate: salon?.LocationData?.Plate || '',
            isPlatePublic: salon?.LocationData?.isPlatePublic || true,
        })
        setSalonPictures(salon?.SalonPictures || [])
        setImagePreview(salon?.ProfilePic || '')
        setCreatedAt(salon?.createdAt || '')
        setMainSalonProperties(salon?.SalonFeatures || [])
        setMainSalonBenefits(salon?.SalonBenefits || [])
        setSelectedServices(
            salon?.Services.filter((el) => el.isPublic == true).map((el) => {
                return { serviceID: el._id, name: el.name }
            }) || []
        )
        setSpecialListTeamMembersMain(
            salon?.Specialists.filter((el) => el.isPublic == true).map((el) => {
                return { specialistID: el._id, FullName: el.FullName }
            }) || []
        )
    }

    return (
        <>
            <div
                className={`absolute pb-10 ${isMobile ? 'w-full p-3 top-[5%]' : 'w-[85%] right-[15%] top-[23%]'} `}
            >
                {isLoading ? (
                    <div
                        className={`relative overflow-y-auto w-full ${isMobile ? '' : ' px-10'} `}
                    >
                        {Profiles.length == 0 ? (
                            <div className="flex flex-col-reverse md:flex-row max-md:pt-20 gap-2 [&>div]:w-full md:[&>div]:w-1/2 max-md:mb-32">
                                <div className="flex flex-col items-center md:items-start gap-10 mt-4 text-[#292929]">
                                    <div className="text-[20px] lg:text-[30px] font-bold">
                                        {lng(
                                            'withReserveOnlineAttractNewCustomers'
                                        )}
                                    </div>
                                    <ul className="max-md:max-w-[326px] max-md:pl-4 space-y-5 md:space-y-10">
                                        <li className="text-[14px] lg:text-[26px] flex items-center gap-2">
                                            <div className="md:hidden min-w-2.5 min-h-2.5 rounded-full bg-[#292929]"></div>
                                            {lng(
                                                'getOnListOfBitifoBeautySalons'
                                            )}
                                        </li>
                                        <li className="text-[14px] lg:text-[24px] flex items-center gap-2">
                                            <div className="md:hidden min-w-2.5 min-h-2.5 rounded-full bg-[#292929]"></div>
                                            {lng(
                                                'reachThousandsOfNewCustomersWhoVisitBitifoEveryDay'
                                            )}
                                        </li>
                                        <li className="text-[14px] lg:text-[26px] flex items-center gap-2">
                                            <div className="md:hidden min-w-2.5 min-h-2.5 rounded-full bg-[#292929]"></div>
                                            {lng(
                                                'neverSpendAnyTimeInYourSalonWithoutClient'
                                            )}
                                        </li>
                                    </ul>

                                    <div className="w-full flex justify-center md:justify-between items-center md:mt-10 xl:mt-32 gap-5">
                                        <div className="py-[7px] text-center w-[138px] lg:w-[217px] lg:px-14 whitespace-nowrap border border-[#004096] text-[#004096] rounded-xl cursor-pointer">
                                            {lng('moreInfo')}
                                        </div>
                                        <div
                                            className="py-2 text-center w-[138px] lg:w-[217px] lg:px-14 whitespace-nowrap bg-[#004096] text-white rounded-xl cursor-pointer"
                                            onClick={handleOpenPopUp}
                                        >
                                            {lng('start')}
                                        </div>
                                    </div>
                                </div>
                                <div className="h-[600px] max-md:-mb-60">
                                    <div className="relative max-md:ml-32 max-[380px]:-ml-5 max-[490px]:ml-0 max-[550px]:ml-16 max-[650px]:ml-24 max-md:scale-50 md:scale-50 lg:scale-75 xl:scale-100 flex items-center">
                                        <div className="flex items-center justify-center max-w-[332px] p-5 bg-[#F2F8FF] rounded-xl absolute left-22 top-0">
                                            <div className="flex flex-col bg-[#FEFEFE] rounded-xl w-[300px] h-[450px] p-5">
                                                <div className="flex flex-col items-center gap-4 pb-3">
                                                    <div className="min-w-[280px] h-[185px]">
                                                        <img
                                                            src={Salon.src}
                                                            alt=""
                                                            className="w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="h-full flex flex-col text-[#4E4E4E] min-w-[270px]">
                                                        <div className="w-full flex items-center justify-between">
                                                            <div className="text-[18px] text-[#292929]">
                                                                {lng(
                                                                    'bitaSalon'
                                                                )}
                                                            </div>

                                                            <div className="flex items-center gap-1">
                                                                ۴.۵
                                                                <StarSVG fill="#21DDB8" />
                                                            </div>
                                                        </div>
                                                        <div className="w-full flex items-center justify-between my-3">
                                                            <div className="flex items-center gap-2">
                                                                <SalonLocationSVG className="[&>*]:fill-[#4E4E4E]" />
                                                                <div>
                                                                    {lng(
                                                                        'tehranMirdamad'
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div>
                                                                    {lng(
                                                                        '9until11'
                                                                    )}
                                                                </div>
                                                                <ClockSVG />
                                                            </div>
                                                        </div>
                                                        <div className="w-full mx-auto border-dashed border-[#D6D6D6] border-4 scale-y-[20%]"></div>
                                                        <div className="w-full grid grid-cols-2 gap-3 my-4">
                                                            {categories.map(
                                                                (
                                                                    cat,
                                                                    index
                                                                ) => (
                                                                    <div
                                                                        className="flex items-center gap-2 text-[#292929] col-span-1"
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        <VerifySVG />
                                                                        {cat}
                                                                    </div>
                                                                )
                                                            )}
                                                        </div>
                                                        <div className="flex items-center justify-between text-[#292929] ">
                                                            <div>
                                                                {lng(
                                                                    '234ActiveReserve'
                                                                )}
                                                            </div>
                                                            <div className="w-[120px] h-10 flex items-center justify-center bg-[#EDEDED] rounded-[10px]">
                                                                {lng(
                                                                    'reserveTime'
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-center max-w-[332px] p-5 bg-[#F2F8FF] rounded-xl absolute left-0 top-28 -z-10">
                                            <div className="relative">
                                                <img
                                                    src={SalonPreview.src}
                                                    alt=""
                                                    className="w-full h-full"
                                                />
                                                <div className="w-full flex flex-col items-center gap-4 pb-3 absolute left-0 bottom-0 bg-white">
                                                    <div className="w-[90%] h-[125px]">
                                                        <img
                                                            src={Salon.src}
                                                            alt=""
                                                            className="w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="h-full flex flex-col text-[#4E4E4E] w-[90%] text-[10px]">
                                                        <div className="w-full flex items-center justify-between">
                                                            <div className="text-[12px] text-[#292929]">
                                                                {lng(
                                                                    'bitaSalon'
                                                                )}
                                                            </div>

                                                            <div className="flex items-center gap-1">
                                                                ۴.۵
                                                                <StarSVG
                                                                    width={10}
                                                                    fill="#21DDB8"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="w-full flex items-center justify-between mt-1">
                                                            <div className="flex items-center gap-1">
                                                                <SalonLocationSVG
                                                                    width={10}
                                                                    className="[&>*]:fill-[#4E4E4E]"
                                                                />
                                                                <div>
                                                                    {lng(
                                                                        'tehranMirdamad'
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <div>
                                                                    {lng(
                                                                        '9until11'
                                                                    )}
                                                                </div>
                                                                <ClockSVG
                                                                    width={10}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div
                                    className="w-max p-4 flex items-center gap-2 border border-primary text-primary [&>svg>*]:stroke-primary rounded-[10px] mb-10 cursor-pointer max-lg:py-[7px] max-lg:text-[14px] max-lg:mx-auto"
                                    onClick={handleOpenPopUp}
                                >
                                    <AddSVG /> {lng('addNewProfile')}
                                </div>
                                <div className="flex flex-col">
                                    {Profiles?.map((item, index) => (
                                        <div
                                            className="max-lg:w-[90%] max-lg:mx-auto flex max-lg:flex-col items-center justify-between bg-[#D9D9D922] rounded-[10px] p-5"
                                            key={index}
                                        >
                                            <div className="flex max-lg:flex-col my-8 gap-4 max-lg:mt-2">
                                                <img
                                                    src={item?.SalonPictures[0]}
                                                    alt=""
                                                    className="h-[130px] lg:h-[184px] w-[305px] rounded-[10px] border"
                                                />
                                                <div className="flex flex-col gap-4">
                                                    <h3 className="md:text-[20px] xl:text-[24px] max-lg:text-center">
                                                        {item?.name}
                                                    </h3>
                                                    <h3 className="text-[12px] md:text-[15px] xl:text-[18px] text-[#292D32]">
                                                        {lng('address')}:{' '}
                                                        {
                                                            item?.LocationData
                                                                ?.City?.name
                                                        }{' '}
                                                        {lng('street')}{' '}
                                                        {
                                                            item?.LocationData
                                                                ?.Street
                                                        }{' '}
                                                        {lng('plate')}{' '}
                                                        {
                                                            item?.LocationData
                                                                ?.Plate
                                                        }
                                                    </h3>
                                                    <div className="w-max bg-primary text-white rounded-[10px] p-3.5 mt-3 cursor-pointer max-lg:hidden">
                                                        {lng(
                                                            'showProfileInBitifo'
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between gap-2 lg:self-start w-full s:w-[305px] lg:w-max">
                                                <div className="w-max bg-primary text-white rounded-[10px] p-2 cursor-pointer text-[14px] lg:hidden">
                                                    {lng('showProfileInBitifo')}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div
                                                        className="bg-[#FFD9D9] w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-md flex items-center justify-center cursor-pointer"
                                                        onClick={() => {
                                                            setDeletePopUp(true)
                                                            setSalon(item)
                                                        }}
                                                    >
                                                        <TrashSVG className="[&>path]:stroke-[#E12E2E]" />
                                                    </div>
                                                    <div
                                                        className="bg-[#E7F1FF] w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-md flex items-center justify-center cursor-pointer"
                                                        onClick={() => {
                                                            editSalon(item)
                                                            handleOpenPopUp()
                                                        }}
                                                    >
                                                        <EditFrameSVG
                                                            className="[&>path]:stroke-[#004097]"
                                                            width="25"
                                                            height="25"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <span className="mr-10">...Loading</span>
                )}
            </div>
            {DeletePopUp && (
                <FullScreenPopUp className="!bg-[#00000070]">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="w-[500px] h-[300px] bg-white border-2 border-[#E2E2E2] rounded-lg flex flex-col justify-around items-center pt-2">
                            <TrashSVG className="[&>path]:stroke-[#E12E2E] scale-[300%]" />
                            <h2 className="text-[22px] text-center">
                                {lng('areYouSureFromDeleteThisProfile')}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-between items-center gap-5">
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] bg-[#004096] text-white rounded-lg cursor-pointer"
                                    onClick={() => deleteSalon(salon)}
                                >
                                    {lng('yes')}
                                </div>
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-lg cursor-pointer"
                                    onClick={() => setDeletePopUp(false)}
                                >
                                    {lng('no')}
                                </div>
                            </div>
                        </div>
                    </div>
                </FullScreenPopUp>
            )}
            {flag && (
                <FullScreenPopUp>
                    <NewProfile
                        handlePopUp={handlePopUp}
                        specialListTeamMembersMain={specialListTeamMembersMain}
                        setSpecialListTeamMembersMain={
                            setSpecialListTeamMembersMain
                        }
                        SalonPictures={SalonPictures}
                        setSalonPictures={setSalonPictures}
                        postProfileHandler={postProfileHandler}
                        selectedServices={selectedServices}
                        setSelectedServices={setSelectedServices}
                        profileFormData={profileFormData}
                        setProfileFormData={setProfileFormData}
                        imagePreview={imagePreview}
                        setImagePreview={setImagePreview}
                        setCreatedAt={setCreatedAt}
                        createdAt={createdAt}
                        selectedSalon={selectedSalon}
                        errors={errors}
                    />
                </FullScreenPopUp>
            )}
            {isDone && (
                <FullScreenPopUp className="overflow-y-auto">
                    <DonePopUp handleDonePage={handleDonePage} />
                </FullScreenPopUp>
            )}
            {isUnDone && (
                <FullScreenPopUp>
                    <UnDonePopUp handleUnDonePage={handleUnDonePage} />
                </FullScreenPopUp>
            )}
        </>
    )
}

export default ProfileDashboard
