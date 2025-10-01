import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import ImageProfile from '../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import ShowDailySVG from '@src/FrontHelpers/images/dashboardImages/ShowDailySVG'
import Show3DaysSVG from '@src/FrontHelpers/images/dashboardImages/Show3DaysSVG'
import ShowWeeklySVG from '@src/FrontHelpers/images/dashboardImages/ShowWeeklySVG'
import MobileDropdown from './MobileDropdown'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import ProfileCircleSVG from '@src/FrontHelpers/images/dashboardImages/ProfileCircleSVG'

const OpenDropdownPersonnel = ({
    toolbar,
    selectedDropFilterItem,
    setSelectedDropFilterItem,
}) => {
    const lng = FrontLang('dashboard')
    const { finalData, isMobile, specialistsWithConfirmedOrders } =
        useContext(BusinessDashboard)
    const [activeDropdownId, setActiveDropdownId] = useState(null)
    const [isMobilePopupOpen, setIsMobilePopupOpen] = useState(false)
    const [validImages, setValidImages] = useState({})
    const [finalSpecialistData, setfinalSpecialistData] = useState([])
    const toggleDropdown = (id, e) => {
        e.stopPropagation()
        if (isMobile) {
            setIsMobilePopupOpen(true)
        } else {
            setActiveDropdownId((prev) => (prev === id ? null : id))
        }
    }
    console.log({ finalData, specialistsWithConfirmedOrders })

    const filtredDataSelector = () => {
        if (!finalData[0]?.Specialists?.length) return

        if (selectedDropFilterItem === 'allPersonnel') {
            return finalData[0].Specialists.filter(
                (item) => item?.status === 'verified'
            )
        } else if (selectedDropFilterItem === 'reservedPersonnel') {
            const pureIds = specialistsWithConfirmedOrders.map(
                (i) => i.specialistID
            )

            return finalData[0].Specialists.filter((item) =>
                pureIds.includes(item._id)
            )
        } else if (selectedDropFilterItem === 'exemplaryPersonnel') {
            return finalData[0].Specialists.filter((item) => !item.status)
        } else []
    }
    useEffect(() => {
        if (selectedDropFilterItem) {
            setfinalSpecialistData(filtredDataSelector())
        }
        console.log('im changing', finalSpecialistData)
    }, [selectedDropFilterItem])

    useEffect(() => {
        const checkImages = async () => {
            const results = {}

            if (Array.isArray(finalData[0]?.Specialists)) {
                await Promise.all(
                    finalData[0].Specialists.map((item) => {
                        return new Promise((resolve) => {
                            if (!item?.ProfilePicUrl) {
                                results[item._id] = false
                                return resolve()
                            }

                            const img = new Image()
                            img.src = item.ProfilePicUrl

                            img.onload = () => {
                                results[item._id] = true
                                resolve()
                            }

                            img.onerror = () => {
                                results[item._id] = false
                                resolve()
                            }
                        })
                    })
                )
            }
            setValidImages(results)
        }
        checkImages()
    }, [finalData])

    return (
        <div className="flex justify-evenly items-center mx-auto h-[80px] xl:h-[100px] shadow-lg rounded-lg">
            {finalSpecialistData === null || undefined ? (
                <p>Loading...</p>
            ) : (
                finalSpecialistData?.map((item) => (
                    <div
                        className="flex flex-col items-center cursor-pointer relative"
                        key={item._id}
                        onClick={(e) => toggleDropdown(item._id, e)}
                    >
                        {validImages[item._id] ? (
                            <img
                                src={item.ProfilePicUrl}
                                alt=""
                                className="rounded-full w-10 h-10 md:w-12 md:h-12 lg:w-12 lg:h-12 xl:w-14 xl:h-14"
                            />
                        ) : (
                            <ProfileCircleSVG
                                className={`w-12 h-12 sm:w-14 sm:h-14 md:w-12 md:h-12 lg:w-12 lg:h-12 xl:w-16 xl:h-16`}
                                stroke={`${isMobile ? '#000' : '#004096'}`}
                            />
                        )}

                        <span className="block pt-1 text-center text-[12px] md:text-[13px] lg:text-[16px]">
                            {item.FullName}
                        </span>

                        {!isMobile && activeDropdownId === item._id && (
                            <div
                                className="flex flex-col gap-3 p-6 text-darkGray w-[190px] text-[14px] bg-white z-50 rounded-xl shadow-xl absolute left-1/2 -translate-x-1/2 top-[98px]
                            [&>div]:flex [&>div]:items-center [&>div]:gap-2 [&>div>svg]:w-6"
                            >
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        toolbar.onView('day')
                                        setActiveDropdownId(null)
                                    }}
                                    className="cursor-pointer hover:text-primary py-1"
                                >
                                    <ShowDailySVG width="24" height="24" />
                                    {lng('day') || 'نمایش روزانه'}
                                </div>
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        toolbar.onView('threeDays')
                                        setActiveDropdownId(null)
                                    }}
                                    className="cursor-pointer hover:text-primary py-1"
                                >
                                    <Show3DaysSVG width="24" height="24" />
                                    {lng('threeDays') || 'نمایش سه روزانه'}
                                </div>
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        toolbar.onView('week')
                                        setActiveDropdownId(null)
                                    }}
                                    className="cursor-pointer hover:text-primary py-1"
                                >
                                    <ShowWeeklySVG width="24" height="24" />
                                    {lng('Week') || 'نمایش هفتگی'}
                                </div>
                                <div className="border-t border-primaryLess py-2 text-center">
                                    زمان مرخصی
                                </div>
                            </div>
                        )}
                    </div>
                ))
            )}
            {/* پاپ‌آپ موبایل */}
            {isMobile && isMobilePopupOpen && (
                <MobileDropdown
                    onClose={() => setIsMobilePopupOpen(false)}
                    toolbar={toolbar}
                    lng={lng}
                />
            )}
        </div>
    )
}

export default OpenDropdownPersonnel
