// function
import { useContext, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
// components
import FullScreenPopUp from '../../../../../Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../../../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import './HairdressingTeamAdd.css'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import ArrowBottomSVG from '../../../../../../images/dashboardImages/ArrowBottomSVG'
import OutputSmallMenu from '@src/FrontHelpers/components/Dashboard-Components/SystemDesign/SmallSelectMenu/OutputSmallMenu'

const HairdressingTeamAdd = ({ handleSelectedItem }) => {
    const { finalData, isMobile, salonBranchState, setSidebarMobileZIndex } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [selected, setSelected] = useState('')
    const [isOpenPopUp, setIsOpenPopUp] = useState(false)
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)
    const handleDropdownToggle = () => {
        setIsOpenAddButton((prev) => !prev)
    }
    const handleRemoveSelected = () => {
        setSelected('')
    }
    const handleOpenPopUp = () => {
        setIsOpenPopUp((prev) => !prev)
        setSidebarMobileZIndex('-z-10')
    }
    const handleClosePopUp = () => {
        handleOpenPopUp()
        setSidebarMobileZIndex('')
        handleRemoveSelected()
    }

    return (
        <>
            {isOpenAddButton && (
                <div
                    onClick={handleDropdownToggle}
                    className="fixed top-0 left-0 w-full h-screen !z-[5] opacity-0"
                ></div>
            )}
            <div
                className={`flex justify-between bg-primaryLess items-center my-8 py-[16px] px-[24px] rounded-[10px] ${isMobile ? 'w-full' : ''}`}
            >
                <div className="flex items-center gap-2">
                    <p className="relative text-[#292D32] font-semibold md:text-[22px]">
                        {lng('hairdressingTeam')}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <OutputSmallMenu />
                    <div
                        onClick={handleOpenPopUp}
                        className="hidden md:flex items-center justify-center cursor-pointer bg-primary text-mainWhite p-2 rounded-[10px] w-[108px] h-[40px]"
                    >
                        <span>{lng('add')}</span>
                    </div>
                </div>

                {isOpenPopUp ? (
                    <FullScreenPopUp>
                        <PopUpNewMembershipWrapper
                            handleRemoveSelected={handleRemoveSelected}
                            handleOpenPopUp={handleOpenPopUp}
                            handleClosePopUp={handleClosePopUp}
                            title={lng('addNewMember')}
                        />
                    </FullScreenPopUp>
                ) : null}
            </div>
        </>
    )
}

export default HairdressingTeamAdd
