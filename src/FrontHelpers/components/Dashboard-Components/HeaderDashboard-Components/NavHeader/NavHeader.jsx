import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG2'
import BellIconSVG from '../../../../images/dashboardImages/BellIconSVG'
import ArrowLeftIconSVG from '../../../../images/dashboardImages/ArrowLeftIconSVG'
import LogoSmallSVG from '../../../../images/dashboardImages/LogoSmallSVG'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import LeftSidePopUpRegister from '../../HeaderDashboard-Components/LeftSidePopUpRegister/LeftSidePopUpRegister'
import PopupCommon from '../../../Public/LeftSideChild/PopupCommon'
import PopupSearch from '../../HeaderDashboard-Components/PopupSearch/PopupSearch'
import ImageProfile from '../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import CircleProgressBar from '../../../Public/CircleProgressBar/CircleProgressBar'
import PendingReservations from '../PopupBell/PendingReservations'
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG'
import Comments from '../PopupBell/Comments'
import StarSVG from '../../../../images/dashboardImages/StarSVG'
import News from '../PopupBell/News'
import MessageTextSVG from '../../../../images/dashboardImages/MessageTextSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'
import { useRouter } from 'next/navigation'

const NavHeader = () => {
    const {
        isMobile,
        isLeftSideOpenPopUp,
        setIsLeftSideOpenPopUp,
        isOpen,
        setIsOpen,
        defaultUser,
        orders,
        finalData,
        setSelectedItemSide,
        setEditMyPersonnel,
        userRole,
        userAccess,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const router = useRouter()
    const [isOpenProfileDropdown, setIsOpenProfileDropdown] = useState(false)
    const profileRef = useRef()
    const [isOpenDaysPopup, setIsOpenDaysPopup] = useState(false)
    const daysPopupRef = useRef()

   const TOTAL_DAYS = 15

const calculateRemainingDays = () => {
    if (!finalData || !finalData[0]) {
        console.log('❌ داده‌ای وجود ندارد')
        return TOTAL_DAYS
    }

    const user = finalData[0]
    let startDate = null

    if (userRole === 'owner') {
        if (user.createdAt) {
            startDate = new Date(user.createdAt)
            console.log('📌 تاریخ ایجاد مالک (Salon createdAt):', startDate)
        }
    } else if (userRole === 'specialist') {
        const specialist = user.Specialists?.find(
            (s) => s._id === currentSpecialist?._id
        )
        if (specialist?.createdAt) {
            startDate = new Date(specialist.createdAt)
            console.log('📌 تاریخ جوین متخصص:', startDate)
        } else if (specialist?.verifiedAt) {
            // fallback
            startDate = new Date(specialist.verifiedAt)
            console.log('📌 تاریخ تایید متخصص:', startDate)
        }
    }

    if (!startDate) {
        console.log('❌ تاریخ شروع نامعتبر است')
        return TOTAL_DAYS
    }

    const currentDate = new Date()
    const timeDifference = currentDate - startDate
    const daysPassed = Math.floor(timeDifference / (1000 * 60 * 60 * 24))+1
    console.log('⏳ روزهای گذشته:', daysPassed)

    const remaining = TOTAL_DAYS - daysPassed
    const result = remaining > 0 ? remaining : 0
    console.log('✅ روزهای باقیمانده:', result)

    return result
}

const remainingDays = calculateRemainingDays()

    const hasFullAccess =
        userRole === 'owner' ||
        (userRole === 'specialist' && userAccess === 'fullAccess')

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setIsOpenProfileDropdown(false)
            }
            if (
                daysPopupRef.current &&
                !daysPopupRef.current.contains(e.target)
            ) {
                setIsOpenDaysPopup(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const DataMenubar = [
        {
            title: 'رزروهای در انتظار تایید',
            component: (
                <PendingReservations
                    oredrs={orders}
                    defaultUser={defaultUser}
                />
            ),
            icon: (isSelected) => (
                <CalendarSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
        {
            title: 'نظرات ثبت شده',
            component: <Comments />,
            icon: (isSelected) => (
                <StarSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
        {
            title: 'اخبار بیتیفو',
            component: <News />,
            icon: (isSelected) => (
                <MessageTextSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
    ]
    const [isOpenSearch, setIsOpenSearch] = useState(false)
    const [isOpenBell, setIsOpenBell] = useState(false)
    const handleOpenSearch = () => {
        setIsOpenSearch((prev) => !prev)
    }
    const handleOpenBell = () => {
        setIsOpenBell((prev) => !prev)
        console.log('ordersssss', orders)
    }

    const handleOpenPopUp = () => {
        setIsLeftSideOpenPopUp((prev) => !prev)
        setIsOpen(!isOpen)
    }
    const pendingOrders = orders?.filter((o) => o.status === 'pending')
    const lenghtOrders = pendingOrders.length

    const handleMyProfile = () => {
        setIsOpenProfileDropdown(false)
        setSelectedItemSide('members')
        setEditMyPersonnel(true)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setIsOpenProfileDropdown(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const userId =
        typeof window !== 'undefined'
            ? localStorage.getItem('activeUser')
            : null

    const currentSpecialist = useMemo(() => {
        return finalData?.[0]?.Specialists?.find((s) => s._id === userId)
    }, [finalData, userId])

    useEffect(() => {
        console.log('👉 userId from localStorage:', userId)
        console.log('👉 Specialists list:', finalData?.[0]?.Specialists)
        console.log('👉 currentSpecialist:', currentSpecialist)
        // console.log('👉 😎:', finalData[0].createdAt)
    }, [finalData])
    return isMobile ? (
        <>
            <div
                className={`w-full flex flex-col fixed top-0 left-0 h-[9%] ${isOpenProfileDropdown ? '!z-[110]' : isOpen ? '!z-[50]' : '!z-[70]'}`}
            >
                {(userRole === 'owner' ||
                    (userRole === 'specialist' &&
                        userAccess === 'fullAccess')) && (
                    <div className="bg-primary flex justify-between items-center pl-4">
                        <div className="flex items-center space-x-5 text-mainWhite">
                            <CircleProgressBar
                                circleWidth="60"
                                radius="18"
                                strokeWidth="5"
                                fontSize="10"
                                register={true}
                                bgColor="#6AE9D3"
                            />
                            <p>{lng('completeRegistration')}</p>
                        </div>
                        <div
                            className="cursor-pointer"
                            onClick={handleOpenPopUp}
                        >
                            <ArrowLeftNavSVG width="25" height="25" />
                        </div>
                    </div>
                )}
                <div className="flex justify-between items-center px-4 bg-white pb-2">
                    {isOpenBell && (
                        <LeftSidePopUp handleOpenPopUp={handleOpenBell}>
                            <PopupCommon
                                handleOpenBell={handleOpenBell}
                                data={DataMenubar}
                            />
                        </LeftSidePopUp>
                    )}

                    <div className="flex items-center gap-2 mt-4">
                        {isOpenSearch && (
                            <PopupSearch handleOpenSearch={handleOpenSearch} />
                        )}
                        <div
                            className="max-s:-mr-2 relative cursor-pointer w-[200px] h-12 max-xl:scale-90 bg-[#6B1E9A] rounded-[50px] flex justify-between items-center pl-2"
                            onClick={() => setIsOpenDaysPopup((prev) => !prev)}
                        >
                            <div className="rounded-full !bg-[#334155] scale-90 [&>svg]:scale-[114%]">
                                <CircleProgressBar
                                    circleWidth="50"
                                    radius="18"
                                    strokeWidth="5"
                                    fontSize="10"
                                    remainingDays={remainingDays}
                                />
                            </div>
                            <span className="text-mainWhite text-[16px] font-bold text-center w-full">
                                سرویس رایگان
                            </span>
                            {/* <BellIconSVG
                                width="24"
                                height="24"
                                className="[&>*]:stroke-white ml-0.5"
                            /> */}
                            {isOpenDaysPopup && (
                                <div
                                    ref={daysPopupRef}
                                    className="absolute md:-left-[220px] md:-bottom-16 -bottom-28 leading-6 -left-[55px] w-[300px] md:w-[600px] py-4 bg-[#334155] rounded-lg cursor-default md:flex md:items-center text-[14px] text-[#E2E8F0] px-2 gap-1"
                                >
                                    <span className="text-[#FF2055] max-w-[120px] truncate max-md:ml-1">
                                        {finalData[0]?.PublicOwnerName
                                            ? `${finalData[0]?.PublicOwnerName} ${lng('dear')}`
                                            : lng('dearManager')}
                                    </span>
                                    ، شما {remainingDays} روز دیگر میتوانید از
                                    نسخه رایگان استفاده کنید برای تمدید اینجا{' '}
                                    <span className="text-[#18CCA9] cursor-pointer">
                                        کلیک کنید
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 max-s:-ml-2">
                        <div
                            onClick={handleOpenSearch}
                            className="rounded-full w-[40px] h-[40px] p-[8px] bg-[#E7EFFA] cursor-pointer"
                        >
                            <SearchIconSVG
                                width="24"
                                height="24"
                                className="[&>*]:stroke-darkGray"
                            />
                        </div>
                        <div
                            onClick={handleOpenBell}
                            className="cursor-pointer relative"
                        >
                            {userRole === 'specialist' && lenghtOrders > 0 ? (
                                <div className="bg-red w-[18px] h-[18px] text-white text-[10px] rounded-full absolute top-0 right-0 z-[100] flex items-center justify-center">
                                    {lenghtOrders}
                                </div>
                            ) : (
                                ''
                            )}
                            <BellIconSVG
                                width="32"
                                height="32"
                                className="[&>*]:stroke-graySlate"
                            />
                        </div>
                        <div
                            className="relative flex items-center"
                            ref={profileRef}
                        >
                            <div
                                className="cursor-pointer [&>div]:!w-[50px] [&>div]:!mt-0"
                                onClick={() =>
                                    setIsOpenProfileDropdown((prev) => !prev)
                                }
                            >
                                <ImageProfile
                                // defaultUser={finalData[0]?.name}
                                // header={true}
                                />
                            </div>

                            {isOpenProfileDropdown && (
                                <div className="absolute top-[110%] left-0 w-36 !z-[110] bg-white shadow-2xl border rounded-xl p-3 text-[14px] [&>div]:p-1.5 [&>div:hover]:bg-[#F5F5F5] [&>div]:cursor-pointer [&>div]:rounded-md overflow-hidden">
                                    <span className="[&>div]:!w-[50px] [&>div]:!mt-0 [&>div]:!justify-end [&>div>p]:!bottom-9 [&>div>p]:!right-10">
                                        <ImageProfile
                                            defaultUser={
                                                userRole === 'owner'
                                                    ? finalData?.[0]?.name
                                                    : currentSpecialist?.FullName
                                            }
                                            header={true}
                                        />
                                        <span className="relative text-right right-11 bottom-9 text-[10px] text-[#808080]">
                                            {finalData[0]?.PublicOwnerName ||
                                                lng('unspecified')}
                                        </span>
                                    </span>
                                    <div
                                        className="-mt-5"
                                        onClick={handleMyProfile}
                                    >
                                        {lng('myProfile')}
                                    </div>

                                    <span className="w-full block h-[1px] bg-[#F4F4F4] my-2"></span>
                                    <div
                                        onClick={() => {
                                            router.push('/fa')
                                            localStorage.removeItem('Token')
                                        }}
                                    >
                                        {lng('logout')}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {isLeftSideOpenPopUp && (
                <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                    <LeftSidePopUpRegister handleOpenPopUp={handleOpenPopUp} />
                </LeftSidePopUp>
            )}
        </>
    ) : (
        <>
            <div
                id="MoriNavMenu"
                className={`fixed top-0 left-0 h-[12%] bg-white w-full border-b-[1px] border-[#2E2B2B1A] rounded-[24px] ${isOpenProfileDropdown ? '!z-[110]' : isOpen ? '!z-[40]' : '!z-[60]'}`}
            >
                <div className="flex items-center justify-between px-5 h-full w-full">
                    <div
                        onClick={() => setSelectedItemSide('calendar')}
                        className="max-xl:scale-75 cursor-pointer"
                    >
                        <LogoSmallSVG width="169" height="70" />
                    </div>
                    <div className="flex items-center gap-6">
                        <div
                            className="-ml-2 max-xl:-ml-8 relative cursor-pointer w-[200px] h-[40%] max-xl:scale-90 bg-[#6B1E9A] rounded-[50px] flex justify-between items-center pl-2"
                            onClick={() => setIsOpenDaysPopup((prev) => !prev)}
                        >
                            <div className="rounded-full text-center !bg-[#334155] scale-90 [&>svg]:scale-[114%]">
                                <CircleProgressBar
                                    circleWidth="50"
                                    radius="18"
                                    strokeWidth="5"
                                    fontSize="10"
                                    remainingDays={remainingDays}
                                />
                            </div>
                            <span className="text-mainWhite text-[16px] font-bold text-center w-full">
                                سرویس رایگان
                            </span>
                            {/* <BellIconSVG
                                width="24"
                                height="24"
                                className="[&>*]:stroke-white ml-0.5"
                            /> */}
                            {isOpenDaysPopup && (
                                <div
                                    ref={daysPopupRef}
                                    className="absolute -left-[220px] -bottom-16 w-[600px] py-4 bg-[#334155] rounded-lg cursor-default flex items-center text-[14px] text-[#E2E8F0] px-2 gap-1"
                                >
                                    <span className="text-[#FF2055] max-w-[120px] truncate">
                                        {finalData[0]?.PublicOwnerName
                                            ? `${finalData[0]?.PublicOwnerName} ${lng('dear')}`
                                            : lng('dearManager')}
                                    </span>
                                    ، شما {daysPassed} روز دیگر میتوانید از نسخه
                                    رایگان استفاده کنید برای تمدید اینجا{' '}
                                    <span className="text-[#18CCA9] cursor-pointer">
                                        کلیک کنید
                                    </span>
                                </div>
                            )}
                        </div>

                        {(userRole === 'owner' ||
                            (userRole === 'specialist' &&
                                userAccess === 'fullAccess')) && (
                            <div
                                onClick={handleOpenPopUp}
                                className="-ml-2 max-xl:-ml-7 relative cursor-pointer w-[200px] h-[40%] max-xl:scale-90 bg-primary rounded-[50px] flex justify-between items-center pl-2"
                            >
                                <CircleProgressBar
                                    circleWidth="50"
                                    radius="18"
                                    strokeWidth="5"
                                    fontSize="10"
                                    register={true}
                                />
                                <span className="text-mainWhite text-[14px]">
                                    {lng('completeRegistration')}
                                </span>
                                <ArrowLeftIconSVG
                                    width="24"
                                    height="24"
                                    fill="#fff"
                                />
                            </div>
                        )}
                        <div className="flex gap-4 -ml-6">
                            <div
                                onClick={handleOpenBell}
                                className="cursor-pointer relative"
                            >
                                {userRole === 'specialist' &&
                                lenghtOrders > 0 ? (
                                    <div className="bg-red w-[18px] h-[18px] text-white text-[10px] rounded-full absolute top-0 right-0 z-[40] flex items-center justify-center">
                                        {lenghtOrders}
                                    </div>
                                ) : (
                                    ''
                                )}

                                <BellIconSVG
                                    width="32"
                                    height="32"
                                    className="[&>*]:stroke-primary"
                                />
                            </div>
                            {isOpenBell && (
                                <LeftSidePopUp handleOpenPopUp={handleOpenBell}>
                                    <PopupCommon
                                        handleOpenBell={handleOpenBell}
                                        data={DataMenubar}
                                        orders={orders}
                                    />
                                </LeftSidePopUp>
                            )}
                            <div
                                onClick={handleOpenSearch}
                                className="cursor-pointer"
                            >
                                <SearchIconSVG
                                    width="32"
                                    height="32"
                                    className="[&>*]:!stroke-primary cursor-pointer"
                                />
                            </div>
                            {isOpenSearch && (
                                <PopupSearch
                                    handleOpenSearch={handleOpenSearch}
                                    orders={orders}
                                />
                            )}
                        </div>
                        <div className="relative" ref={profileRef}>
                            <div
                                className="cursor-pointer [&>div]:!w-[70px]"
                                onClick={() =>
                                    setIsOpenProfileDropdown((prev) => !prev)
                                }
                            >
                                <ImageProfile
                                // defaultUser={finalData[0]?.name}
                                // header={true}
                                />
                            </div>

                            {isOpenProfileDropdown && (
                                <div className="absolute top-[110%] -left-5 w-36 bg-white shadow-2xl border rounded-xl p-3 text-[14px] [&>div]:p-1.5 [&>div:hover]:bg-[#F5F5F5] [&>div]:cursor-pointer [&>div]:rounded-md overflow-hidden">
                                    <span className="[&>div]:!w-[130px] [&>div]:!justify-start [&>div>p]:!bottom-2.5">
                                        <ImageProfile
                                             defaultUser={
                                                userRole === 'owner'
                                                    ? finalData?.[0]?.name
                                                    : currentSpecialist?.FullName
                                            }
                                            header={true}
                                        />
                                        <span className="relative text-right right-10 bottom-5 text-[10px] text-[#808080]">
                                            {finalData[0]?.PublicOwnerName ||
                                                lng('unspecified')}
                                        </span>
                                    </span>
                                    <div
                                        className="-mt-4"
                                        onClick={handleMyProfile}
                                    >
                                        {lng('myProfile')}
                                    </div>

                                    <span className="w-full block h-[1px] bg-[#F4F4F4] my-2"></span>
                                    <div
                                        onClick={() => {
                                            localStorage.removeItem('Token')
                                            router.push('/fa')
                                        }}
                                    >
                                        {lng('logout')}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {isLeftSideOpenPopUp && (
                <LeftSidePopUp handleOpenPopUp={handleOpenPopUp}>
                    <LeftSidePopUpRegister handleOpenPopUp={handleOpenPopUp} />
                </LeftSidePopUp>
            )}
        </>
    )
}

export default NavHeader
