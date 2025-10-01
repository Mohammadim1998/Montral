'use client'
import { useContext, useEffect, useState, Suspense, lazy } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { AddSalonServiceAction } from '../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import axios from 'axios'
// context
import { BusinessDashboard } from '../../../context/BusinessDashboardProvider'

// loader
import Loading from './loading'
// components
import CalendarDashboard from '../../../FrontHelpers/components/Dashboard-Components/CalendarDashboard-Components/CalendarDashboard/CalendarDashboard'
import LogoutDashboard from '../../../FrontHelpers/components/Dashboard-Components/LogoutDashboard-Components/LogoutDashboard/LogoutDashboard'
import PersonnelSchedule from '../../../FrontHelpers/components/Dashboard-Components/PersonnelDashboard-Components/PersonnelSchedule/PersonnelSchedule'
import PersonnelMembersWrapper from '../../../FrontHelpers/components/Dashboard-Components/PersonnelDashboard-Components/PersonnelMembers/PersonnelMembersWrapper/PersonnelMembersWrapper'
import SalonLeave from '@src/FrontHelpers/components/Dashboard-Components/PersonnelDashboard-Components/SalonLeave/SalonLeave'
import FrontLang from '../../../FrontHelpers/Funcs/Langs/FrontLang'
import SidebarMobile from '../../../FrontHelpers/components/Dashboard-Components/Sidebar-Components/SidebarMobile/SidebarMobile'
import Sidebar from '../../../FrontHelpers/components/Dashboard-Components/Sidebar-Components/Sidebar/Sidebar'
import NavHeader from '../../../FrontHelpers/components/Dashboard-Components/HeaderDashboard-Components/NavHeader/NavHeader'
// Lazy load dashboard components
const ProfileDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/ProfileDashboard-Components/ProfileDashboard'
        )
)
const HomeDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/HomeDashboard-Components/HomeDashboard/HomeDashboard'
        )
)
const ServicesDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/ServicesDashboard-Components/ServicesDashboard/ServicesDashboard'
        )
)
const CustomersDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/CustomersDashboard-Components/CustomersDashboard/CustomerDashboard/CustomersDashboard'
        )
)
const ReportsDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/ReportsDashboard-Components/ReportsDashboard/ReportsDashboard.jsx'
        )
)
const SettingsDashboard = lazy(
    () =>
        import(
            '../../../FrontHelpers/components/Dashboard-Components/SettingsDashboard-Components/SettingsDashboard/SettingsDashboard'
        )
)

const page = () => {
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const menuOptions = [
        { ID: 'services', title: FrontLang('dashboard')('service') },
        { ID: 'grouping', title: FrontLang('dashboard')('grouping') },
    ]
    // Context values
    const {
        UserSelectedSalon,
        setUserSelectedSalon,
        finder,
        setIsDropdownOpen,
        setSelectedItemSide,
        selectedItemSide,
        selectedItemSideForRes,
        setSelectedItemSideForRes,
        setIsLeftSideOpenPopUp,
        FeatureDataCompleteRegister,
        isOpenFullPopUp,
        setIsOpenFullPopUp,
        setPriceValue,
        setSelectedTimeValue,
        setSelectedPriceType,
        doneSteps,
    } = useContext(BusinessDashboard)

    // Local states
    const [isMobile, setIsMobile] = useState()
    const [isOpenPopUp, setIsOpenPopUp] = useState(false)
    const [select, setSelect] = useState('')
    const [WhichPopUpShow, setWhichPopUpShow] = useState('')
    const [isOpenBottomPopUp, setIsOpenBottomPopUp] = useState(false)
    const [isOpenTurnPopup, setIsOpenTurnPopup] = useState(false)
    const [selected, setSelected] = useState('')
    const [selectedEdit, setSelectedEdit] = useState(false)
    const [basicServiceData, setBasicServiceData] = useState({
        name: '',
        serviceType: '',
        description: '',
    })
    const [categoryID, setCategoryID] = useState('')
    const [categoryName, setCategoryName] = useState('')
    const [workExamplePhoto, setWorkExamplePhoto] = useState([])
    const [specialListTeamMembersMain, setSpecialListTeamMembersMain] =
        useState([])
    const [pricingOptionData, setPricingOptionData] = useState([
        { time: 0, price: 0, priceType: '' },
    ])

    // Redux selectors
    const userSalons = useSelector((state) => state.SalonUserPanelReducer)
    const UserSalons = useSelector(
        (state) => state.SalonUserPanelReducer?.UserSalons
    )
    const Salons = useSelector((state) => state.SalonUserPanelReducer?.Salons)

    // Handlers
    const handleRemoveSelected = () => setWhichPopUpShow('')
    const handleOpenPopUp = (title) => {
        setIsOpenPopUp((prev) => !prev)
        setSelect(title)
    }
    const handleOpenBottomPopUp = () => setIsOpenBottomPopUp((prev) => !prev)
    const handleSelectedItemSideMenu = (ID) => {
        if (ID === 'add' && selectedItemSideForRes === 'services')
            setSelectedItemSide('services')
        else setSelectedItemSide(ID)
        setIsDropdownOpen(false)
        if (ID === 'add') handleOpenBottomPopUp()
        else setSelectedItemSideForRes(ID)
    }
    const handleOpenTurnPopup = () => setIsOpenTurnPopup((prev) => !prev)
    const handleOpenGrouping = () => setSelectedEdit((prev) => !prev)
    const handleRemoveSelectedOption = () => setSelected('')
    const handleOpenFullPopUp = () => setIsOpenFullPopUp((prev) => !prev)
    const handleCloseFullPopUp = (isService) => {
        if (isService) emptyService()
        handleOpenFullPopUp()
        handleRemoveSelectedOption()
        handleOpenBottomPopUp()
    }
    const changeHandler = (event) => {
        const { name, value } = event.target
        setBasicServiceData((prev) => ({ ...prev, [name]: value }))
    }

    // Service data handler
    const sendServiceDataHandler = () => {
        const body = {
            name: basicServiceData.name,
            serviceType: {
                name: basicServiceData.serviceType,
                ID: basicServiceData.serviceType,
            },
            category: { name: categoryName, ID: categoryID },
            priceData: pricingOptionData,
            WorkExamplePhoto: workExamplePhoto,
            ServiceEmployers: specialListTeamMembersMain,
        }
        if (basicServiceData.description.trim() !== '')
            body.description = basicServiceData.description.trim()
        const Data = { salonID, body }
        try {
            dispatch(AddSalonServiceAction(Data))
        } catch (error) {
            console.log('add salon service err >>>', error)
        }
        emptyService()
    }

    // Reset service form
    const emptyService = () => {
        setBasicServiceData({ name: '', serviceType: '', description: '' })
        setWorkExamplePhoto([])
        setSpecialListTeamMembersMain([])
        setPricingOptionData([{ time: 0, price: 0, priceType: '' }])
        setCategoryName('')
        setCategoryID('')
        setPriceValue(null)
        setSelectedTimeValue('')
        setSelectedPriceType('')
    }

    // Token validation
    useEffect(() => {
        const validateToken = async () => {
            if (typeof window === 'undefined') return
            const activeUserID = localStorage.getItem('activeUser')
            if (activeUserID) {
                const sessionStr = localStorage.getItem(
                    `session_${activeUserID}`
                )
                if (sessionStr) {
                    try {
                        const parsedSession = JSON.parse(sessionStr)
                        if (
                            parsedSession.token &&
                            parsedSession.role === 'owner'
                        )
                            return
                    } catch (err) {}
                }
            }
            const token = localStorage.getItem('Token')
            if (!token) return router.replace('/fa/business-auth')
            try {
                const res = await axios.get('/api/auth/validate-token/', {
                    headers: { 'x-auth-user-token': token },
                })
                if (!res.data.status) router.replace('/fa/business-auth')
            } catch (err) {
                if (
                    activeUserID &&
                    localStorage.getItem(`session_${activeUserID}`)
                )
                    return
                router.replace('/fa/business-auth')
            }
        }
        validateToken()
    }, [])

    // Push salon id to URL
    useEffect(() => {
        if (finder === -1) return
        function setQueryString(key) {
            const SearchParams = new URLSearchParams(searchParams?.toString())
            SearchParams.set(
                key,
                userSalons?.UserSalons[finder >= 0 ? finder : 0]?.SalonID
            )
            router.push(pathname + '?' + SearchParams.toString())
        }
        const currentSalonID = searchParams.get('salonID')
        const newSalonID =
            userSalons?.UserSalons[finder >= 0 ? finder : 0]?.SalonID
        if (currentSalonID !== newSalonID) setQueryString('salonID')
    }, [finder])

    const salonID = searchParams.get('salonID')

    useEffect(() => {
        if (selectedItemSide === 'calendar' && doneSteps <= 1 && Salons?.[0])
            setIsLeftSideOpenPopUp(true)
    }, [selectedItemSide, doneSteps, Salons])

    // Responsive
    useEffect(() => {
        setIsMobile(window.innerWidth < 768)
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    if (isMobile === undefined || null) return null

    return (
        <div className="flex">
            {isMobile ? (
                <SidebarMobile
                    onSelectedItemSideMenu={handleSelectedItemSideMenu}
                    isOpenBottomPopUp={isOpenBottomPopUp}
                    handleOpenBottomPopUp={handleOpenBottomPopUp}
                    handleOpenPopUp={handleOpenPopUp}
                    isOpenPopUp={isOpenPopUp}
                />
            ) : (
                <Sidebar
                    onSelectedItemSideMenu={handleSelectedItemSideMenu}
                    selectedItemSide={selectedItemSide}
                />
            )}

            <div className="flex w-full h-full flex-col">
                <NavHeader />
                <Suspense fallback={<Loading />}>
                    {selectedItemSide === 'profile' && (
                        <ProfileDashboard
                            specialListTeamMembersMain={
                                specialListTeamMembersMain
                            }
                            setSpecialListTeamMembersMain={
                                setSpecialListTeamMembersMain
                            }
                        />
                    )}
                    {selectedItemSide === 'home' && (
                        <HomeDashboard
                            UserSelectedSalon={UserSelectedSalon}
                            setUserSelectedSalon={setUserSelectedSalon}
                        />
                    )}

                    {selectedItemSide === 'services' && (
                        <ServicesDashboard
                            isOpenTurnPopup={isOpenTurnPopup}
                            handleOpenTurnPopup={handleOpenTurnPopup}
                            isOpenBottomPopUp={isOpenBottomPopUp}
                            handleOpenBottomPopUp={handleOpenBottomPopUp}
                            sendServiceDataHandler={sendServiceDataHandler}
                            workExamplePhoto={workExamplePhoto}
                            setWorkExamplePhoto={setWorkExamplePhoto}
                            setCategoryName={setCategoryName}
                            categoryName={categoryName}
                            setCategoryID={setCategoryID}
                            categoryID={categoryID}
                            basicServiceData={basicServiceData}
                            setBasicServiceData={setBasicServiceData}
                            specialListTeamMembersMain={
                                specialListTeamMembersMain
                            }
                            pricingOptionData={pricingOptionData}
                            setPricingOptionData={setPricingOptionData}
                            setSpecialListTeamMembersMain={
                                setSpecialListTeamMembersMain
                            }
                            menuOptions={menuOptions}
                            handleCloseFullPopUp={handleCloseFullPopUp}
                            isService
                            selected={selected}
                            setSelected={setSelected}
                            handleOpenFullPopUp={handleOpenFullPopUp}
                            isOpenFullPopUp={isOpenFullPopUp}
                            emptyService={emptyService}
                        />
                    )}
                    {selectedItemSide === 'customers' && <CustomersDashboard />}
                    {selectedItemSide === 'reports' && <ReportsDashboard />}
                    {selectedItemSide === 'settings' && <SettingsDashboard />}
                    {selectedItemSide === 'logout' && <LogoutDashboard />}
                </Suspense>
                {selectedItemSide === 'calendar' && (
                    <CalendarDashboard
                        UserSelectedSalon={UserSelectedSalon}
                        handleOpenPopUp={handleOpenPopUp}
                        isOpenPopUp={isOpenPopUp}
                        select={select}
                        setWhichPopUpShow={setWhichPopUpShow}
                        handleRemoveSelected={handleRemoveSelected}
                        setUserSelectedSalon={setUserSelectedSalon}
                    />
                )}
                <div
                    className={
                        selectedItemSide === 'members' ||
                        selectedItemSide === 'schedule' ||
                        selectedItemSide === 'salonLeave'
                            ? `absolute pb-10  ${isMobile ? 'w-full top-[20%] p-3' : 'w-[82%] right-[16.6%] top-[11.5%]'} `
                            : 'hidden'
                    }
                >
                    <div
                        className={`w-full min-h-screen ${selectedItemSide === 'schedule' ? '' : 'overflow-y-auto'} `}
                    >
                        {selectedItemSide === 'members' && (
                            <PersonnelMembersWrapper
                                isOpenPopUp={isOpenPopUp}
                                handleOpenBottomPopUp={handleOpenBottomPopUp}
                            />
                        )}
                        {selectedItemSide === 'schedule' && (
                            <PersonnelSchedule
                                selected={selected}
                                setSelected={setSelected}
                                isOpenPopUp={isOpenPopUp}
                                handleOpenPopUp={handleOpenPopUp}
                                btnText={lng('add')}
                                handleOpenBottomPopUp={handleOpenBottomPopUp}
                                handleRemoveSelectedOption={
                                    handleRemoveSelectedOption
                                }
                            />
                        )}
                        {selectedItemSide === 'salonLeave' && <SalonLeave />}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page
