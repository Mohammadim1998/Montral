import React, { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getOneCustomer } from '../../../../redux/UserPanel/Crm/CrmActions'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import PersonnelSetting from '../../../../images/dashboardImages/PersonnelSetting'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// components
import OverallActivity from '../Overallperformance/OverallActivity'
import CustomerPersonnelInfo from '../CrmPersonnelInfo/CustomerPersonnelInfo'
import CustomerReservation from '../CustomerReservation/CustomerReservation'
import CustomerComment from '../CustomerComment/CustomerComment'
import BottomPopUp from '../../../Public/BottomPopUp/BottomPopUp'
import BottomPopUpCustomerChild from '../BottomPopUpCustomerChild/BottomPopUpCustomerChild'
import DeleteBottomPopUp from '../DeleteBottomPopUp/DeleteBottomPopUp'
import { salonDeleteCustomerAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import PosibilitiesMenuCheck from '../../PersonnelDashboard-Components/PersonnelMembers/PersonnelMembersWrapper/PosibilitiesMenuCheck/PosibilitiesMenuCheck'

const CustomerPanel = ({ customerID, setCustomerPanelToggle }) => {
    const { salonID, isMobile , finalData } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [selectedItemToShow, setSelectedItemToShow] = useState('شخصی')
    const [bottomPopUpToggle, setBottomPopUpToggle] = useState(false)
    const [deletePopUpToggle, setDeletePopUpToggle] = useState(false)
    const [isOpenMenuPossibilities, setIsOpenMenuPossibilities] =
        useState(false)
    const crmState = useSelector((state) => state.CrmReducer.Crm)

    const handleOpenMenuPossibilities = () => {
        setIsOpenMenuPossibilities((prev) => !prev)
    }
    
    const dispatch = useDispatch()
    useEffect(() => {
        const ReqBody = {
            salonID,
            customerID,
        }
        dispatch(getOneCustomer(ReqBody))
    }, [finalData])

    const menuListDataMenu = [
        {
            title: lng('check'),
        },
        {
            title: lng('personal'),
        },
        {
            title: lng('reservationsMade'),
        },
        {
            title: lng('commentRegistered'),
        },
    ]

    const menuListDataSmallMenu = [
        {
            ID: 'edit',
            title: lng('edit'),
        },
        {
            ID: 'delete',
            title: lng('delete'),
        },
    ]
    let birthDateISO = crmState?.birthDate ? new Date(crmState.birthDate) : null

    let customerBirthDate = ''
    if (crmState?.birthDate && !isNaN(crmState.birthDate)) {
        customerBirthDate = new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }).format(new Date(crmState.birthDate))
    }

    let customerJoinTime = ''
    if (crmState?.JoinTime && !isNaN(crmState.JoinTime)) {
        customerJoinTime =
            new Intl.DateTimeFormat('fa-IR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
            }).format(new Date(crmState?.JoinTime * 1000)) || ''
    }

    const handleSelectAction = (id) => {
        if (id === 'delete') {
            setBottomPopUpToggle(false)
            setDeletePopUpToggle(true)
        }
    }

    const handleSelectDeleteAction = (id) => {
        if (id === 'delete') {
            const ReqData = {
                salonID,
                customerID: crmState?._id,
            }

            dispatch(salonDeleteCustomerAction(ReqData))
            setCustomerPanelToggle(false)
            setBottomPopUpToggle(false)
            setDeletePopUpToggle(false)
        } else {
            setDeletePopUpToggle(false)
            setBottomPopUpToggle(true)
        }
    }

    return (
        <div
            className={`text-[#001633]
        ${!isMobile ? 'fixed top-0 left-0 w-1/2 z-[70] min-h-full flex flex-col p-3 bg-mainWhite' : 'w-full min-h-full px-3'}
        `}
        >
            <div className="flex cursor-pointer px-4 pt-4 items-center w-full justify-end">
                <div className="flex flex-row-reverse w-full justify-between items-center">
                    <div
                        onClick={() => setCustomerPanelToggle(false)}
                        className="cursor-pointer"
                    >
                        <CloseCircle stroke="black" width="32" />
                    </div>
                    <p className="text-[22px] font-semibold">
                        {selectedItemToShow}
                    </p>
                </div>
            </div>
            <div className="flex flex-row-reverse mt-6 w-full h-[calc(100svh-10svh)] justify-evenly items-center">
                <div className="w-[45%] h-full pr-3 flex flex-col items-center gap-3">
                    <div className="h-[15%] w-[90%]">
                        <div className="flex justify-end gap-3 items-center w-full h-full">
                            <div className="flex flex-col justify-between gap-2 text-[20px] text-[#222E44] text-left">
                                {crmState?.FullName}
                                <div
                                    onClick={handleOpenMenuPossibilities}
                                    className={`w-[141px] md:w-full px-4 xl:px-8 h-[36px] flex gap-4 items-center justify-center cursor-pointer self-center bg-[#F8F8F8] rounded-[10px] text-darkGray relative ${isOpenMenuPossibilities ? '!z-[99999]' : ''}`}
                                >
                                    <span className="!text-[16px]">
                                        {lng('possibilities')}
                                    </span>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            transition: 'transform 0.3s ease',
                                            transform: `rotate(${isOpenMenuPossibilities ? '0deg' : '180deg'})`,
                                        }}
                                    >
                                        <ArrowTopSVG width="12" height="12" />
                                    </div>

                                    {isOpenMenuPossibilities && (
                                        <div>
                                            <PosibilitiesMenuCheck
                                                isClient={true}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-center items-center rounded-full">
                                <img
                                    src="/icon/page/NargesAbbasi.png"
                                    className="lg:w-[64px] lg:h-[64px] rounded-full"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 w-[90%] mx-auto border-dashed border-[#DCDCDC] border-4 scale-y-[20%]"></div>
                    <div className="h-[60%] w-full">
                        <div className="w-full flex-col items-center rounded-[10px] gap-4 flex h-full">
                            {menuListDataMenu.map((item, index) => (
                                <div
                                    key={index}
                                    onClick={() =>
                                        setSelectedItemToShow(item.title)
                                    }
                                    className={`bg-[#F6F6F6] ${selectedItemToShow === item.title && '!bg-[#F5F2FF] border-[#5D5FEF] border-[1px]'} text-center flex items-center justify-center px-2 w-[90%] h-[52px] rounded-[5px] text-[#292D32] cursor-pointer`}
                                >
                                    {item.title}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="w-[2px] h-full  bg-[#222e4431]"></div>
                <div className="w-[55%] h-full">
                    <div className="h-[90%] w-full overflow-y-auto">
                        {selectedItemToShow === lng('check') ? (
                            <OverallActivity
                                isMobile={isMobile}
                                selectedItemToShow={selectedItemToShow}
                            />
                        ) : null}
                        {selectedItemToShow === lng('personal') ? (
                            <CustomerPersonnelInfo
                                birthDateISO={birthDateISO}
                                customerBirthDate={customerBirthDate}
                                customerJoinTime={customerJoinTime}
                                crmState={crmState}
                            />
                        ) : null}
                        {selectedItemToShow === lng('reservationsMade') ? (
                            <CustomerReservation
                                selectedItemToShow={selectedItemToShow}
                            />
                        ) : null}
                        {selectedItemToShow === lng('commentRegistered') ? (
                            <CustomerComment
                                selectedItemToShow={selectedItemToShow}
                            />
                        ) : null}
                    </div>
                </div>
            </div>
            {bottomPopUpToggle ? (
                <BottomPopUp
                    height={'h-[27%]'}
                    handleOpenBottomPopUp={() =>
                        setBottomPopUpToggle(!bottomPopUpToggle)
                    }
                >
                    <BottomPopUpCustomerChild
                        compoName="customerPanel"
                        menuListDataSmallMenu={menuListDataSmallMenu}
                        handleSelectAction={handleSelectAction}
                        setBottomPopUpToggle={setBottomPopUpToggle}
                    />
                </BottomPopUp>
            ) : null}
            {deletePopUpToggle ? (
                <BottomPopUp
                    height={'h-[214px]'}
                    handleOpenBottomPopUp={() =>
                        setBottomPopUpToggle(!bottomPopUpToggle)
                    }
                >
                    <DeleteBottomPopUp
                        compoName="customerPanel"
                        menuListDataSmallMenu={menuListDataSmallMenu}
                        handleSelectDeleteAction={handleSelectDeleteAction}
                        setDeletePopUpToggle={setDeletePopUpToggle}
                    />
                </BottomPopUp>
            ) : null}
        </div>
    )
}

export default CustomerPanel
