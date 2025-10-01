import React, { useContext, useEffect, useState } from 'react'
import Branches from '../../CalendarDashboard-Components/Branches/Branches'
import AllPersonnel from '../../CalendarDashboard-Components/AllPersonnel/AllPersonnel'
import WatingList from '../../CalendarDashboard-Components/WatingList/WatingList'
import AddButton from '../../CalendarDashboard-Components/AddButton/AddButton'
import SettingButton from '../../CalendarDashboard-Components/SettingButton/SettingButton'
import TimeLimit from '../../../Public/TimeLimit/TimeLimit'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const NavCalendar = ({
    customerForCanceling,
    setSelectedCancelReason,
    selectedCancelReason,
    setCustomerForCanceling,
    toolbar,
    ViewCalendar,
    setDefaultDate,
    calendarTimeStamp,
    setSelectedTimeStamp,
    onSelectingDate,
    setOnSelectingDate,
    isOpenPopUpSideBar,
    handleOpenPopUpSideBar,
    selectedSideBar,
    setSelectedSideBar,
    setSelectedDropFilterItem,
    selectedDropFilterItem,
}) => {
    const { isMobile, userRole, userAccess } = useContext(BusinessDashboard)
    const [isOpenPopUpSetting, setIsOpenPopUpSetting] = useState(false)
    const [Time, setTime] = useState()
    const [isOpenBranches, setIsOpenBranches] = useState(false)
    const [isOpenAllPersonnel, setIsOpenAllPersonnel] = useState(false)
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)

    useEffect(() => {
        if (!Time) return
        setDefaultDate(new Date(Time * 1000))
    }, [Time])

    const handleRemoveSelected = () => setSelectedSideBar('')
    const handleClose = () => {
        setIsOpenBranches(false)
        setIsOpenAllPersonnel(false)
    }

    const hasFullAccess =
        userRole === 'owner' ||
        (userRole === 'specialist' && userAccess === 'fullAccess')
    return (
        <>
            {isMobile ? (
                <div className="bg-transparent max-w-full flex flex-wrap justify-between gap-2 p-5 items-center text-[10px] md:text-[12px]">
                    {/* بک‌دراپ برای بستن */}
                    {isOpenBranches && (
                        <div
                            onClick={handleClose}
                            className="w-full h-full fixed top-0 right-0"
                        ></div>
                    )}
                    {isOpenAllPersonnel && (
                        <div
                            onClick={handleClose}
                            className="w-full h-full fixed top-0 right-0"
                        ></div>
                    )}

                    <div className="flex mx-4 gap-2 one">
                        {hasFullAccess && (
                            <Branches
                                isOpenBranches={isOpenBranches}
                                setIsOpenBranches={setIsOpenBranches}
                                setIsOpenAllPersonnel={setIsOpenAllPersonnel}
                                handleRemoveSelected={handleRemoveSelected}
                                setIsOpenAddButton={setIsOpenAddButton}
                            />
                        )}

                        {hasFullAccess && (
                            <AllPersonnel
                                setSelectedDropFilterItem={
                                    setSelectedDropFilterItem
                                }
                                selectedDropFilterItem={selectedDropFilterItem}
                                isOpenAllPersonnel={isOpenAllPersonnel}
                                setIsOpenAllPersonnel={setIsOpenAllPersonnel}
                                setIsOpenBranches={setIsOpenBranches}
                                setIsOpenAddButton={setIsOpenAddButton}
                            />
                        )}

                        <WatingList />
                    </div>

                    <div className="flex items-center gap-2 w-full h-full">
                        <MultiDatePicker setTime={setTime} />
                        <TimeLimit
                            toolbar={toolbar}
                            ViewCalendar={ViewCalendar}
                        />
                    </div>
                </div>
            ) : (
                <div className="bg-[#B1C9E9] max-w-full flex flex-wrap justify-between gap-2 px-10 py-5 items-center rounded-[24px] text-[10px] md:text-[12px]">
                    {isOpenBranches && (
                        <div
                            onClick={handleClose}
                            className="w-full h-full fixed top-0 right-0"
                        ></div>
                    )}
                    {isOpenAllPersonnel && (
                        <div
                            onClick={handleClose}
                            className="w-full h-full fixed top-0 right-0"
                        ></div>
                    )}

                    <div className="flex justify-between gap-3 one">
                        {hasFullAccess && (
                            <Branches
                                isOpenBranches={isOpenBranches}
                                setIsOpenBranches={setIsOpenBranches}
                                setIsOpenAllPersonnel={setIsOpenAllPersonnel}
                                handleRemoveSelected={handleRemoveSelected}
                                setIsOpenAddButton={setIsOpenAddButton}
                            />
                        )}

                        {hasFullAccess && (
                            <AllPersonnel
                                setSelectedDropFilterItem={
                                    setSelectedDropFilterItem
                                }
                                selectedDropFilterItem={selectedDropFilterItem}
                                isOpenAllPersonnel={isOpenAllPersonnel}
                                setIsOpenAllPersonnel={setIsOpenAllPersonnel}
                                setIsOpenBranches={setIsOpenBranches}
                                setIsOpenAddButton={setIsOpenAddButton}
                            />
                        )}
                    </div>

                    <div className="flex justify-center tow">
                        <MultiDatePicker setTime={setTime} />
                    </div>

                    <div className="flex gap-3 three justify-between max-xl:w-full">
                        <WatingList
                            setSelectedTimeStamp={setSelectedTimeStamp}
                            isMobile={isMobile}
                        />
                        <TimeLimit
                            toolbar={toolbar}
                            ViewCalendar={ViewCalendar}
                        />
                        {hasFullAccess && (
                            <AddButton
                                setSelectedTimeStamp={setSelectedTimeStamp}
                                calendarTimeStamp={calendarTimeStamp}
                                isOpenPopUp={isOpenPopUpSideBar}
                                selected={selectedSideBar}
                                setSelected={setSelectedSideBar}
                                handleOpenPopUp={handleOpenPopUpSideBar}
                                setCustomerForCanceling={
                                    setCustomerForCanceling
                                }
                                customerForCanceling={customerForCanceling}
                                setSelectedCancelReason={
                                    setSelectedCancelReason
                                }
                                selectedCancelReason={selectedCancelReason}
                                isOpenAddButton={isOpenAddButton}
                                setIsOpenAddButton={setIsOpenAddButton}
                                setIsOpenAllPersonnel={setIsOpenAllPersonnel}
                                setIsOpenBranches={setIsOpenBranches}
                                onSelectingDate={onSelectingDate}
                                setOnSelectingDate={setOnSelectingDate}
                            />
                        )}
                    </div>

                    {isMobile && (
                        <div className="flex gap-4">
                            <WatingList isMobile={isMobile} />
                            <TimeLimit
                                toolbar={toolbar}
                                ViewCalendar={ViewCalendar}
                            />
                        </div>
                    )}
                </div>
            )}
        </>
    )
}

export default NavCalendar
