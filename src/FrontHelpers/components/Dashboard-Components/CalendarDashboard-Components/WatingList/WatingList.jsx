import { useContext, useState } from 'react'
import AddCalendar from '../../../../images/dashboardImages/AddCalendar'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import PopupCommon from '../../../Public/LeftSideChild/PopupCommon'
import PendingApproval from '../../CalendarDashboard-Components/WatingList/PendingApproval'
import Expired from '../../CalendarDashboard-Components/WatingList/Expired'
import CalendarSVG from '../../../../images/dashboardImages/CalendarSVG'
import CalendarRemoveSVG from '../../../../images/dashboardImages/CalendarRemoveSVG'
import Reserved from '../../CalendarDashboard-Components/WatingList/Reserved'
import CalendarTickSVG from '../../../../images/dashboardImages/CalendarTickSVG'

import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import { useSelector } from 'react-redux'

const WatingList = ({ setSelectedTimeStamp }) => {
    const { isMobile, orders, defaultUser, userRole } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [isOpenWatingList, setIsOpenOpenWatingList] = useState(false)

    const DataReserves = [
        { title: 'همه رزروها', value: 'همه رزروها', label: 'همه رزروها' },
        { title: 'امروز', value: 'امروز', label: 'امروز' },
        { title: 'سه روز آینده', value: 'سه روز آینده', label: 'سه روز آینده' },
        { title: '7 روز آینده', value: '7 روز آینده', label: '7 روز آینده' },
        { title: '30 روز آینده', value: '30 روز آینده', label: '30 روز آینده' },
    ]
    const onSelectingDate = useSelector(
        (state) => state.SalonUserPanelReducer.onSelectingDate
    )
    console.log({ onSelectingDate })
    const DataWaitingList = [
        {
            title: 'در انتظار تایید',
            component: (
                <PendingApproval
                    DataReserves={DataReserves}
                    orders={orders}
                    defaultUser={defaultUser}
                    setSelectedTimeStamp={setSelectedTimeStamp}
                    closeLeftSide={setIsOpenOpenWatingList}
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
            title: 'منقضی شده',
            component: <Expired DataReserves={DataReserves} />,
            icon: (isSelected) => (
                <CalendarRemoveSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
        {
            title: 'رزرو شده',
            component: <Reserved DataReserves={DataReserves} />,
            icon: (isSelected) => (
                <CalendarTickSVG
                    width={`${isMobile ? '24' : '40'}`}
                    height={`${isMobile ? '24' : '40'}`}
                    stroke={isSelected ? '#FFFFFF' : '#004096'}
                />
            ),
        },
    ]

    const handleOpenWaitingList = () => {
        setIsOpenOpenWatingList((prev) => !prev)
    }

    return (
        <>
            <div
                onClick={handleOpenWaitingList}
                className={`bg-mainWhite ${
                    isMobile
                        ? 'rounded-full w-[42px] h-[40px] border-[2px] border-[#F5F6F7]'
                        : `rounded-[20px] ${userRole === 'owner' ? 'w-[28%] h-[48px]' : 'w-[48%]'}`
                } flex justify-between px-2 items-center cursor-pointer hover:bg-primaryLess`}
            >
                {isMobile ? '' : <p className="">{lng('waitingList')}</p>}
                <AddCalendar
                    width="24"
                    height="24"
                    stroke={`${isMobile ? '#004096' : '#B1C9E9'}`}
                />
            </div>

            {isOpenWatingList && (
                <LeftSidePopUp
                    isMobile={isMobile}
                    handleOpenPopUp={handleOpenWaitingList}
                >
                    <PopupCommon
                        isMobile={isMobile}
                        data={DataWaitingList}
                        handleOpenBell={handleOpenWaitingList}
                    />
                </LeftSidePopUp>
            )}
        </>
    )
}

export default WatingList
