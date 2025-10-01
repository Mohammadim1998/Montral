import { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getOneCustomer } from '../../../../redux/UserPanel/Crm/CrmActions'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import PersonnelSetting from '../../../../images/dashboardImages/PersonnelSetting'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG'
import Profile from '../../../../images/dashboardImages/Profile'
import ArrowRightSVG from '../../../../images/dashboardImages/ArrowRightSVG'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'
// components
import OverallActivity from '../Overallperformance/OverallActivity'
import CustomerReservation from '../CustomerReservation/CustomerReservation'
import CustomerComment from '../CustomerComment/CustomerComment'
import BottomPopUp from '../../../Public/BottomPopUp/BottomPopUp'
import BottomPopUpCustomerChild from '../BottomPopUpCustomerChild/BottomPopUpCustomerChild'
import DeleteBottomPopUp from '../DeleteBottomPopUp/DeleteBottomPopUp'
import { salonDeleteCustomerAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const CustomerMobilePanel = ({ customerID, setCustomerPanelToggle }) => {
    const { salonID, isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [selectedItemToShow, setSelectedItemToShow] = useState('home')
    const [bottomPopUpToggle, setBottomPopUpToggle] = useState(false)
    const [deletePopUpToggle, setDeletePopUpToggle] = useState(false)
    const crmState = useSelector((state) => state.CrmReducer.Crm)
    console.log(crmState, 'CRRRMMMMM')
    const dispatch = useDispatch()
    useEffect(() => {
        const ReqBody = {
            salonID,
            customerID,
        }
        dispatch(getOneCustomer(ReqBody))
    }, [])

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
    const customerJoinTime = new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(crmState?.JoinTime)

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
            className={` 
        ${!isMobile ? 'fixed top-0 left-0 w-[60%] min-h-full p-3 bg-mainWhite' : 'w-full min-h-full px-3 mb-40'}
        `}
        >
            <div className="flex cursor-pointer  items-center w-full justify-end">
                <div className="flex flex-row-reverse w-full justify-between items-center">
                    <div
                        onClick={() => setCustomerPanelToggle(false)}
                        className="cursor-pointer"
                    >
                        <CloseCircle stroke="black" width="24" />
                    </div>
                    {selectedItemToShow !== 'home' ? (
                        <div
                            className="cursor-pointer flex items-center gap-4"
                            onClick={() => setSelectedItemToShow('home')}
                        >
                            <ArrowRightSVG width="24" />
                            <div className="w-[40px] h-[40px] flex justify-center items-center border-primary border-[2px] rounded-full">
                                <img
                                    src="/icon/page/NargesAbbasi.png"
                                    className="w-[32px] h-[32px] rounded-full"
                                />
                            </div>
                            <p className="text-[12px]">{crmState?.FullName}</p>
                        </div>
                    ) : null}
                </div>
            </div>
            {selectedItemToShow === 'home' ? (
                <>
                    <div className="flex justify-center flex-col gap-3 items-center w-full mt-[40px]">
                        <div className="w-[80px] h-[80px] flex justify-center items-center border-primary border-[2px] rounded-full">
                            <img
                                src="/icon/page/NargesAbbasi.png"
                                className="w-[64px] h-[64px] rounded-full"
                            />
                        </div>
                        <p>{crmState?.FullName}</p>
                    </div>
                    <div className="w-full flex items-center mt-8">
                        <div className="w-[90%] h-[32px] flex items-center justify-center cursor-pointer text-primary bg-[#E7EFFA] border-[1px] border-primary rounded-xl">
                            <p>{lng('reserve')}</p>
                        </div>
                        <div className="flex w-[18%] justify-end pl-2 items-center">
                            <div
                                onClick={() => setBottomPopUpToggle(true)}
                                className="w-[30px] cursor-pointer h-[30px] rounded-full flex justify-center border-[1px] border-[#5d38de] items-center"
                            >
                                <PersonnelSetting
                                    fill="#5d38de"
                                    with="24"
                                    height="24"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="w-full border-[1px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex h-[100px] justify-between px-10 py-4 mt-8">
                        <div className="w-full flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div>
                                    <CalendarSVG
                                        stroke="#5d38de"
                                        with="24"
                                        height="24"
                                    />
                                </div>
                                <p className="text-[14px] font-medium">
                                    {customerJoinTime}
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div>
                                    <Profile
                                        stroke="#5d38de"
                                        with="24"
                                        height="24"
                                    />
                                </div>
                                <p className="text-[14px] font-medium">
                                    {lng('age')}
                                </p>
                            </div>
                        </div>
                        <div className="w-full flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div>
                                    <CalendarSVG
                                        stroke="#5d38de"
                                        with="24"
                                        height="24"
                                    />
                                </div>
                                <p className="text-[14px] font-medium">
                                    {customerJoinTime}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full border-[1px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex h-[259px] justify-between p-4 mt-8">
                        <div
                            onClick={() => setSelectedItemToShow('عملکرد کلی')}
                            className="w-full cursor-pointer hover:bg-[#D0E0F5] flex py-3 justify-between items-center"
                        >
                            <p className="text-[14px] font-semibold">
                                {lng("overallFunctionality")}
                            </p>
                            <div>
                                <ArrowLeftNavSVG
                                    fill={'fill-[#56BCAA]'}
                                    width="20"
                                />
                            </div>
                        </div>
                        <div
                            onClick={() =>
                                setSelectedItemToShow('رزروهایی که انجام شده')
                            }
                            className="w-full cursor-pointer hover:bg-[#D0E0F5] flex py-3 justify-between items-center"
                        >
                            <p className="text-[14px] font-semibold">
                                {lng("completeReservations")}
                            </p>
                            <div>
                                <ArrowLeftNavSVG
                                    fill={'fill-[#56BCAA]'}
                                    width="20"
                                />
                            </div>
                        </div>
                        <div
                            onClick={() =>
                                setSelectedItemToShow('نظراتی که ثبت شده ')
                            }
                            className="w-full cursor-pointer hover:bg-[#D0E0F5] flex py-3 justify-between items-center"
                        >
                            <p className="text-[14px] font-semibold">
                                {lng("submitedFeedbacks")}
                            </p>
                            <div>
                                <ArrowLeftNavSVG
                                    fill={'fill-[#56BCAA]'}
                                    width="20"
                                />
                            </div>
                        </div>
                    </div>
                </>
            ) : null}
            {selectedItemToShow === 'عملکرد کلی' ? (
                <OverallActivity selectedItemToShow={selectedItemToShow} />
            ) : null}
            {selectedItemToShow === 'رزروهایی که انجام شده' ? (
                <CustomerReservation selectedItemToShow={selectedItemToShow} />
            ) : null}
            {selectedItemToShow === 'نظراتی که ثبت شده ' ? (
                <CustomerComment selectedItemToShow={selectedItemToShow} />
            ) : null}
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

export default CustomerMobilePanel
