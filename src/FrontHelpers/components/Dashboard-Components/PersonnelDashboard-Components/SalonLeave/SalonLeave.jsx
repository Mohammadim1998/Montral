import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import ArrowLeftBlack from '@src/FrontHelpers/images/dashboardImages/ArrowLeftBlack'
import { useContext, useEffect, useState } from 'react'
import PopUpPersonnelSchedule from '../PopUpPersonnelSchedule/PopUpPersonnelSchedule'
import PopUpPersonnelScheduleChild from '../PopUpPersonnelScheduleChild/PopUpPersonnelScheduleChild'
import moment from 'moment-jalaali'
import DeleteSVG2 from '@src/FrontHelpers/images/dashboardImages/DeleteSVG2'
import EditFrameSVG from '@src/FrontHelpers/images/dashboardImages/EditFrameSVG'

const SalonLeave = () => {
    const [isOpen, setIsOpen] = useState(false)

    const {
        finalData,
        setSelectedItemSide,
        setDefaultSubItem,
        setSidebarMobileZIndex,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const pageHandler = () => {
        setSelectedItemSide('schedule')
        setDefaultSubItem('schedule')
    }

    const handlePopUp = () => {
        setIsOpen((prev) => !prev)
    }
    useEffect(() => {
        if (isOpen) setSidebarMobileZIndex('-z-10')
        else if (!isOpen) setSidebarMobileZIndex('')
    }, [isOpen])

    moment.loadPersian({ usePersianDigits: false })

    return (
        <>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={isOpen ? 'OverlayMori !z-[70]' : ''}
            ></div>
            <div className="relative pt-10 w-[96%] mx-auto pb-32 md:pb-0">
                <div className="flex flex-col items-center justify-between">
                    <div className="w-full flex items-center justify-between [&>svg]:cursor-pointer">
                        <div className="md:text-[20px] font-bold text-darkGray mt-2">
                            {lng('closureOfTheBarberShop')}
                        </div>
                        <ArrowLeftBlack
                            stroke="#000"
                            width={25}
                            height={24}
                            onClick={pageHandler}
                        />
                    </div>
                    <div
                        className="w-full md:w-[150px] h-12 md:bg-primary border border-primary md:border-none text-primary md:text-white rounded-[10px] flex items-center justify-center self-end my-5 cursor-pointer"
                        onClick={handlePopUp}
                    >
                        {lng('newClosingDate')}
                    </div>
                    <div className="w-full p-4 flex flex-col gap-3 rounded-[10px] bg-[#ECE9F9] my-5">
                        <h3 className="text-darkGray text-[20px]">
                            {lng('hairSalonClosingPeriod')}
                        </h3>
                        <h3 className="text-darkGrayLighter">
                            {lng('determineHowLongYourBusinessWillBeClosed')}
                        </h3>
                    </div>
                </div>
                <div className="w-full flex flex-col">
                    {finalData[0]?.Leaves?.map((item, index) => (
                        <div
                            className="w-full rounded-[10px] flex flex-col border-2 border-[#71717150] p-5 my-2 gap-2"
                            key={index}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                    <div>
                                        {moment(item.startTime).format(
                                            'dddd، jD jMMMM، jYYYY'
                                        )}
                                    </div>
                                    <span>-</span>

                                    <div>
                                        {moment(item.endTime).format(
                                            'dddd، jD jMMMM، jYYYY'
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <EditFrameSVG
                                        width="24"
                                        height="24"
                                        className="[&>*]:stroke-darkGray"
                                    />
                                    <DeleteSVG2
                                        width="24"
                                        height="24"
                                        stroke="#A5A9B2"
                                    />
                                </div>
                            </div>
                            <div className="text-darkGrayLighter">شعب : همه شعبه ها</div> {/* موقت اینطوریه تا شعب اوکی بشه */}
                            <div className="text-darkGrayLighter">{lng("Description")} : {item.description}</div>
                        </div>
                    ))}
                </div>
            </div>
            {isOpen ? (
                <PopUpPersonnelSchedule handleClosePopUp={handlePopUp}>
                    <PopUpPersonnelScheduleChild
                        handleClosePopUp={handlePopUp}
                    />
                </PopUpPersonnelSchedule>
            ) : null}
        </>
    )
}

export default SalonLeave
