'use client'
// Funcs
import { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux' // useSelector اضافه شد
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
// SVG
import ArrowTopSVG from '../../../../../images/dashboardImages/ArrowTopSVG'
import ArrowBottomSVG from '../../../../../images/dashboardImages/ArrowBottomSVG'
// Components
import PossibilitiesSmallMenu from '../PossibilitiesSmallMenu/PossibilitiesSmallMenu'
import Loading from '../../../../Public/Loading/Loading'
import MoreSVG from '../../../../../images/dashboardImages/MoreSVG'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import PopUpAddVacationTime from '../../PopUpAddVacationTime/PopUpAddVacationTime'
import PopUpAddVacationTimeChild from '../../PopUpAddVacationTimeChild/PopUpAddVacationTimeChild'
import { DeleteSpecialListMember } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { toast } from 'react-toastify'

const TeamMembers = ({
    searchQuery,
    setSelectedPerssonel,
    selectedPerssonel,
    handleSelectedPossibilitiesItem,
    handleSelectedPerssonel,
    handleOpenPopUp,
    selectedPossibilitiesItem,
    filterStatus,
    handleOpenBottomPopUp,
    setSmallMenuIdToggle,
    setIsOpenMenuPossibilities,
    handleOpenMenuPossibilities,
    isOpenMenuPossibilities,
    smallMenuIdToggle,
    setIsOpenPopUp,
}) => {
    const { finalData, isMobile, setSidebarMobileZIndex } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [isOpenOptions, setIsOpenOptions] = useState(false)
    const [imageError, setImageError] = useState({})
    const dispatch = useDispatch()
    
    // دریافت داده‌های پرسنل از Redux Store
    const specialists = useSelector(state => state.salonSpecialists?.specialists || finalData[0]?.Specialists || [])

    const filterSelector = () => {
        if (filterStatus === '' && Array.isArray(specialists)) {
            return specialists.filter((personnel) =>
                personnel.FullName.includes(searchQuery)
            )
        } else if (filterStatus === 'alphabet') {
            return specialists?.sort((a, b) =>
                a.FullName.localeCompare(b.FullName, 'fa')
            )
        }
        return []
    }

    const handleCloseOptionPopUp = () => {
        setIsOpenOptions((prev) => !prev)
    }
    
    const handleDeleteSelected = async () => {
        try {
            for (const personnel of selectedPerssonel) {
                await dispatch(
                    DeleteSpecialListMember({
                        salonID: finalData[0]._id, 
                        specialistID: personnel._id, 
                    })
                )
            }

            setSelectedPerssonel([])
            toast.success('پرسنل انتخابی با موفقیت حذف شد')
        } catch (error) {
            console.error(error)
            toast.error('خطا در حذف پرسنل')
        }
    }

    useEffect(() => {
        if (isOpenOptions) setSidebarMobileZIndex('-z-10')
        else setSidebarMobileZIndex('')
    }, [isOpenOptions])

    const filteredData = filterSelector()

    const getStatusLabel = (item) => {
        if (!item.status) return null

        const now = Date.now()
        let createdAt = null

        if (item.JoinTime) {
            createdAt = new Date(item.JoinTime * 1000).getTime()
        } else if (item.createdAt) {
            createdAt = new Date(item.createdAt).getTime()
        } else if (item.verificationExpiresAt) {
            createdAt = new Date(item.verificationExpiresAt).getTime()
        }

        if (!createdAt || isNaN(createdAt)) return null

        const threeDays = 3 * 24 * 60 * 60 * 1000
        if (now - createdAt > threeDays) return null

        const colors = {
            pending: '#ffa07a',
            verified: '#34c759',
            rejected: '#ff0000',
        }

        const labels = {
            pending: 'در حال انتظار',
            verified: 'ورود انجام شد',
            rejected: 'رد شده',
        }

        return (
            <p style={{ color: colors[item.status] }}>{labels[item.status]}</p>
        )
    }

    if (filteredData?.length === undefined) {
        return <Loading />
    } else if (Array.isArray(filteredData) && filteredData.length === 0) {
        return <p>هیچ پرسنلی ثبت نشده است</p>
    } else {
        return (
            <>
                {selectedPerssonel.length > 0 && (
                    <div className="flex justify-between items-center bg-rose-100 text-rose-600 px-4 py-2 rounded-md mb-4">
                        <p>{selectedPerssonel.length} پرسنل انتخاب شده</p>
                        <button
                            onClick={handleDeleteSelected}
                            className="bg-rose-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600"
                        >
                            حذف پرسنل انتخاب‌شده
                        </button>
                    </div>
                )}

                {isOpenMenuPossibilities && (
                    <div
                        onClick={handleOpenMenuPossibilities}
                        className="OverlayMori !z-[70] min-h-full"
                    ></div>
                )}

                <div
                    onClick={handleCloseOptionPopUp}
                    className={isOpenOptions ? 'OverlayMori !z-[70]' : ''}
                ></div>

                {/* تیتر جدول */}
                <div className="headerTable hidden md:flex items-center justify-between h-[84px] rounded-[10px] bg-[#F8F8F8] text-primary p-[10px] font-bold text-[20px]">
                    <div className="w-full flex justify-start">
                        <p className="">{lng('MemberName')}</p>
                    </div>
                    <div className="w-full flex justify-end">
                        <p>{lng('Contacts')}</p>
                    </div>
                    <div className="w-full flex justify-end">
                        <p>{lng('score')}</p>
                    </div>
                    <div className="w-full">
                        <p></p>
                    </div>
                </div>

                {/* لیست پرسنل */}
                <ul className="rows mb-24 md:mb-0">
                    {filteredData?.map((item) => (
                        <li
                            key={item._id}
                            className="flex h-[84px] text-[12px] md:text-[14px] lg:text-[16px] font-medium items-center justify-between"
                        >
                            {/* ✅ چک‌باکس انتخاب پرسنل */}
                            <input
                                type="checkbox"
                                checked={
                                    Array.isArray(selectedPerssonel) &&
                                    selectedPerssonel.some(
                                        (p) => p._id === item._id
                                    )
                                }
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setSelectedPerssonel([
                                            ...(selectedPerssonel || []),
                                            item,
                                        ])
                                    } else {
                                        setSelectedPerssonel(
                                            (selectedPerssonel || []).filter(
                                                (p) => p._id !== item._id
                                            )
                                        )
                                    }
                                }}
                                className="mr-2 cursor-pointer"
                            />

                            <div
                                onClick={() => handleSelectedPerssonel(item)}
                                className="flex gap-2 items-center w-full cursor-pointer px-2 max-md:max-w-[250px]"
                            >
                                <div className="w-10 h-10 lg:w-12 lg:h-12">
                                    {item.ProfilePicUrl &&
                                    !imageError[item._id] ? (
                                        <img
                                            className="w-full h-full rounded-full border-primary border-[1px] object-cover"
                                            src={item.ProfilePicUrl}
                                            onError={() =>
                                                setImageError((prev) => ({
                                                    ...prev,
                                                    [item._id]: true,
                                                }))
                                            }
                                        />
                                    ) : (
                                        <div
                                            className={`flex items-center justify-center ${
                                                isMobile
                                                    ? '[&>div]:!mt-0 mt-[3px]'
                                                    : 'scale-150 mt-1.5'
                                            } mr-1`}
                                        >
                                            <ImageProfile />
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-1 text-[#292929] ">
                                    <div>
                                        <p>{item.FullName}</p>
                                        {getStatusLabel(item)}
                                    </div>
                                </div>
                            </div>

                            <div className="w-full flex flex-col items-center text-[12px] md:text-[14px] lg:text-[16px] text-[#575757] max-md:max-w-[180px]">
                                <span className="hidden md:block">
                                    {item.Email}
                                </span>
                                <span>{item.PhoneNumber}</span>
                            </div>

                            <div className="w-full hidden md:flex flex-col items-center text-[12px] md:text-[14px] lg:text-[16px] text-[#575757]">
                                <span>{lng('noCommentRegistered')}</span>
                            </div>

                            <div
                                className={`flex justify-end items-center p-2 relative rounded-full max-md:bg-white ${
                                    isOpenMenuPossibilities &&
                                    smallMenuIdToggle === item._id
                                        ? '!z-[80]'
                                        : ''
                                }`}
                            >
                                <div
                                    onClick={() =>
                                        handleOpenMenuPossibilities(item)
                                    }
                                    className={` ${
                                        isMobile
                                            ? ''
                                            : `relative  bg-[#F8F8F8] w-[150px] h-[38px] p-[10px] flex gap-[8px] items-center justify-center border rounded-[10px] text-darkGray`
                                    }  cursor-pointer  `}
                                >
                                    {isMobile ? (
                                        <div>
                                            <MoreSVG
                                                width="25"
                                                height="25"
                                                className="[&>path]:!stroke-black [&>path:nth-child(2)]:stroke-[#00000040]"
                                            />
                                        </div>
                                    ) : (
                                        <p>{lng('possibilities')}</p>
                                    )}

                                    {isOpenMenuPossibilities &&
                                    smallMenuIdToggle === item._id ? (
                                        <div
                                            className={`${
                                                isMobile ? 'hidden' : ''
                                            }`}
                                        >
                                            <ArrowTopSVG
                                                width="12"
                                                height="12"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className={`${
                                                isMobile ? 'hidden' : ''
                                            }`}
                                        >
                                            <ArrowBottomSVG
                                                width="12"
                                                height="12"
                                            />
                                        </div>
                                    )}

                                    {isOpenMenuPossibilities &&
                                    smallMenuIdToggle === item._id ? (
                                        <div className="md:w-[120px] absolute left-[-1px] top-2">
                                            <PossibilitiesSmallMenu
                                                handleSelectedPossibilitiesItem={
                                                    handleSelectedPossibilitiesItem
                                                }
                                                isOpenMenuPossibilities={
                                                    isOpenMenuPossibilities
                                                }
                                                data={item}
                                                setSelectedPerssonel={
                                                    setSelectedPerssonel
                                                }
                                                handleSelectedPerssonel={
                                                    handleSelectedPerssonel
                                                }
                                                setIsOpenPopUp={setIsOpenPopUp}
                                                handleCloseOptionPopUp={
                                                    handleCloseOptionPopUp
                                                }
                                            />
                                        </div>
                                    ) : null}
                                </div>

                                {selectedPossibilitiesItem ===
                                    lng('downtime') && isOpenOptions ? (
                                    <PopUpAddVacationTime
                                        handleClosePopUp={
                                            handleCloseOptionPopUp
                                        }
                                    >
                                        <PopUpAddVacationTimeChild
                                            handleClosePopUp={
                                                handleCloseOptionPopUp
                                            }
                                        />
                                    </PopUpAddVacationTime>
                                ) : null}
                            </div>
                        </li>
                    ))}
                </ul>
            </>
        )
    }
}

export default TeamMembers