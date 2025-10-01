'use client'
import { useSearchParams } from 'next/navigation'
import { createContext, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FrontLang from '../FrontHelpers/Funcs/Langs/FrontLang'
import {
    getSalonBranchesAction,
    getUserSalon,
    getUserSalons,
} from '../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { getOrdersAction } from '../FrontHelpers/redux/UserPanel/Orders/OrdersActions'
import { getBlockingTimesAction } from '@src/FrontHelpers/redux/UserPanel/Blockings/BlockingActions'
import i18next from 'i18next'

export const BusinessDashboard = createContext()

const BusinessDashboardProvider = ({ children }) => {
    const currentLng = i18next.language
    const lng = FrontLang('dashboard')
    const searchParams = useSearchParams()
    const [isEditProfile, setIsEditProfile] = useState(false)
    const [editedServiceCon, setEditedServiceCon] = useState(false)
    const [RegisterStatus, setRegisterStatus] = useState(false)
    const [isMobile, setIsMobile] = useState()
    const [percentage, setPercentage] = useState()
    const [filterStatus, setFilterStatus] = useState('')
    const [selectedCustomFilter, setSelectedCustomFilter] = useState('')
    const [UserSelectedSalon, setUserSelectedSalon] = useState('')
    const [isLeftSideOpenPopUp, setIsLeftSideOpenPopUp] = useState(true)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [defaultSubItem, setDefaultSubItem] = useState(null)
    const [isOpen, setIsOpen] = useState(false)
    const [editMyPersonnel, setEditMyPersonnel] = useState(false)
    const [selectedItemSide, setSelectedItemSide] = useState('calendar')
    const [SidebarMobileZIndex, setSidebarMobileZIndex] = useState('')
    const [selectedItemSideForRes, setSelectedItemSideForRes] = useState('')
    const [MainSalonProperties, setMainSalonProperties] = useState([])
    const [MainSalonBenefits, setMainSalonBenefits] = useState([])
    const [isOpenPopUpPersonnelMobile, setIsOpenPopUpPersonnelMobile] =
        useState(false)
    // leftSidePopUpCheck
    const [selectMenuItem, setSelectMenuItem] = useState('check')
    const [refreshCRM, setRefreshCRM] = useState(false)
    const [csvFilteredContextData, setCsvFilteredContextData] = useState([])
    const [isEditMode, setIsEditMode] = useState(null)
    const [selectedPriceType, setSelectedPriceType] = useState('')
    const [selectedTimeValue, setSelectedTimeValue] = useState('')
    const [priceValue, setPriceValue] = useState(null)
    const [isOpenAddPopup, setIsOpenAddPopup] = useState(false)
    const [isSpecOpenPopUp, setIsSpecOpenPopUp] = useState(false)
    const [selectedItemMoreMenu, setSelectedItemMoreMenu] = useState('')
    const [isOpenFullPopUp, setIsOpenFullPopUp] = useState('')
    const [user, setUser] = useState(null)
    const [userRole, setUserRole] = useState(null)
    const [userAccess, setUserAccess] = useState(null)
    const [userStatus, setUserStatus] = useState(null)
    const [currentUser, setCurrentUser] = useState(null)

    useEffect(() => {
        const loadUserData = () => {
            const activeUserID = localStorage.getItem('activeUser')
            if (activeUserID) {
                const sessionStr = localStorage.getItem(
                    `session_${activeUserID}`
                )
                if (sessionStr) {
                    try {
                        const parsedSession = JSON.parse(sessionStr)
                        setCurrentUser(parsedSession)
                        setUserRole(localStorage.getItem('role'))
                        setUserAccess(localStorage.getItem('accessLevel'))
                        setUserStatus(localStorage.getItem('status'))
                        console.log('📍 Loaded Role:', parsedSession.role)
                        return true
                    } catch (parseErr) {
                        console.error('❌ JSON Parse Error:', parseErr)
                    }
                }
            }

            const legacyRole = localStorage.getItem('role')
            console.log('📍 Legacy Role:', legacyRole)
            if (legacyRole) {
                setUserRole(legacyRole)
                setUserAccess(localStorage.getItem('accessLevel'))
                setUserStatus(localStorage.getItem('status'))
                return true
            }
            return false
        }
        loadUserData()
    }, [])
    useEffect(() => {
        const storedUser = localStorage.getItem('businessUser')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    const updateUser = (userData) => {
        if (userData.role === 'owner') {
            userData.status = 'verified'
        }

        setUser(userData)

        if (userData.role) setUserRole(userData.role)
        if (userData.accessLevel) setUserAccess(userData.accessLevel)
        if (userData.status) setUserStatus(userData.status)

        if (userData.userID) {
            setCurrentUser(userData)
            localStorage.setItem(
                `session_${userData.userID}`,
                JSON.stringify(userData)
            )
            localStorage.setItem('activeUser', userData.userID)
        }

        localStorage.setItem('businessUser', JSON.stringify(userData))
        if (userData.role) localStorage.setItem('role', userData.role)
        if (userData.accessLevel)
            localStorage.setItem('accessLevel', userData.accessLevel)
        if (userData.status) localStorage.setItem('status', userData.status)
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('businessUser')
    }
    useEffect(() => {
        if (userRole === 'owner') {
            setIsLeftSideOpenPopUp(true)
        } else {
            setIsLeftSideOpenPopUp(false)
        }
    }, [userRole])

    const dispatch = useDispatch()
    const salonID = searchParams.get('salonID')
    const userSalons = useSelector((state) => state.SalonUserPanelReducer)
    const defaultUser = userSalons?.UserSalons?.[0]?.name
    const orders = useSelector((state) => state.CrmOrdersReducer.Orders)
    const blockingTimes = useSelector(
        (state) => state.BlockingReducer.blockingTimes || []
    )
    useEffect(() => {
        if (salonID) {
            dispatch(getBlockingTimesAction({ salonID }))
        }
    }, [salonID, dispatch])
    const confirmedOrders = useSelector((state) =>
        state.CrmOrdersReducer.Orders.filter(
            (order) => order.status === 'confirmed'
        )
    )
    const specialistsWithConfirmedOrders = useMemo(() => {
        const specialists = confirmedOrders.flatMap((order) =>
            order.orderedServices.map((service) => ({
                specialistID: service.specialistID,
                specialistName: service.specialistName,
            }))
        )

        // حذف تکراری‌ها
        const unique = []
        const seen = new Set()

        for (const sp of specialists) {
            if (!seen.has(sp.specialistID)) {
                seen.add(sp.specialistID)
                unique.push(sp)
            }
        }

        return unique
    }, [confirmedOrders])
    // ******** Process The User Salon
    useEffect(() => {
        if (salonID) {
            console.log('📣 dispatching getOrdersAction...')
            dispatch(getOrdersAction({ salonID }))
        }
    }, [salonID])
    useEffect(() => {
        if (!UserSelectedSalon && userSalons?.UserSalons?.length) {
            setUserSelectedSalon(userSalons.UserSalons[0].SalonID)
        }
    }, [userSalons?.UserSalons?.length])
    useEffect(() => {
        if (
            !userSalons?.UserSalons?.length &&
            !location.pathname.startsWith('/fa/salons')
        ) {
            dispatch(getUserSalons())
            console.log('getUserSalons fired')
        }
    }, [])
    useEffect(() => {
        const ReqBody = {
            salonID,
        }
        if (salonID) {
            dispatch(getUserSalon(ReqBody))
            console.log('get Salons fired')
        }
    }, [salonID, UserSelectedSalon])
    const finder = useMemo(() => {
        if (!UserSelectedSalon || !userSalons?.UserSalons?.length) return -1
        const clean = (str) => {
            if (typeof str !== 'string') return ''
            return str.trim().replace(/^"|"$/g, '')
        }
        return userSalons.UserSalons.findIndex(
            (salon) => clean(salon.SalonID) === clean(UserSelectedSalon)
        )
    }, [userSalons?.UserSalons, UserSelectedSalon])
    // console.log(`finder:${finder}`)
    const Salons = useSelector((state) => state.SalonUserPanelReducer?.Salons)
    
    const UserSalons = useSelector(
        (state) => state.SalonUserPanelReducer?.UserSalons
    )
    // ! get parent salon branches
    const salonBranchState = useSelector(
        (state) => state.SalonUserPanelReducer.BranchSalons
    )
    useEffect(() => {
        if (!salonID) return
        const DATA = {
            salonParentID: salonID,
        }
        dispatch(getSalonBranchesAction(DATA))
    }, [salonID])
    // *********** Complete Register Step
    const FeatureDataCompleteRegister = [
        {
            ID: 'addListOfServices',
            title: lng('addListOfServices'),
            status: !!Salons[0]?.Services?.length,
        },
        {
            ID: 'AddPersonnel',
            title: lng('AddPersonnel'),
            status: (Salons[0]?.Specialists?.length || 0) > 1,
        },
        {
            ID: 'completeProfileAndYourSalonInfo',
            title: lng('completeProfileAndYourSalonInfo'),
            status: !!Salons[0]?.isPublic,
        },
    ]
    const updateEditedServiceConField = (field, value) => {
        setEditedServiceCon((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    useEffect(() => {
        const stepsDone = FeatureDataCompleteRegister.filter(
            (item) => item.status
        ).length
        let newPercent = stepsDone * 33
        if (newPercent === 99) newPercent = 100
        setPercentage(newPercent)
    }, [Salons, lng])
    // HANDLE MOBILE AND DESKTOP RESPONSIVE
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        setIsMobile(window.innerWidth < 768)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize) // cleanup correct
    }, [])
    return (
        <BusinessDashboard.Provider
            value={{
                isMobile,
                finalData: Salons,
                finder,
                salonID,
                percentage,
                userSalons,
                UserSalons,
                filterStatus,
                setFilterStatus,
                selectedCustomFilter,
                setSelectedCustomFilter,
                isEditProfile,
                setIsEditProfile,
                editedServiceCon,
                setEditedServiceCon,
                RegisterStatus,
                setRegisterStatus,
                FeatureDataCompleteRegister,
                UserSelectedSalon,
                setUserSelectedSalon,
                salonBranchState,
                isLeftSideOpenPopUp,
                setIsLeftSideOpenPopUp,
                isDropdownOpen,
                setIsDropdownOpen,
                defaultSubItem,
                setDefaultSubItem,
                isOpen,
                setIsOpen,
                selectedItemSide,
                setSelectedItemSide,
                isSpecOpenPopUp,
                setIsSpecOpenPopUp,
                selectedItemMoreMenu,
                setSelectedItemMoreMenu,
                isOpenFullPopUp,
                setIsOpenFullPopUp,
                SidebarMobileZIndex,
                setSidebarMobileZIndex,
                selectMenuItem,
                setSelectMenuItem,
                selectedItemSideForRes,
                setSelectedItemSideForRes,
                MainSalonProperties,
                setMainSalonProperties,
                MainSalonBenefits,
                setMainSalonBenefits,
                isOpenPopUpPersonnelMobile,
                setIsOpenPopUpPersonnelMobile,
                refreshCRM,
                setRefreshCRM,
                csvFilteredContextData,
                setCsvFilteredContextData,
                defaultUser,
                orders,
                confirmedOrders,
                priceValue,
                setPriceValue,
                selectedPriceType,
                setSelectedPriceType,
                selectedTimeValue,
                setSelectedTimeValue,
                updateEditedServiceConField,
                isEditMode,
                setIsEditMode,
                editMyPersonnel,
                setEditMyPersonnel,
                blockingTimes,
                currentUser,
                setCurrentUser,
                userRole,
                setUserRole,
                userAccess,
                setUserAccess,
                userStatus,
                setUserStatus,
                updateUser,
                specialistsWithConfirmedOrders,
            }}
        >
            {children}
        </BusinessDashboard.Provider>
    )
}
export default BusinessDashboardProvider
