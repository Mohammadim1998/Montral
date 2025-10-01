import { useContext, useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
// components
import SearchIconSVG from '../../../images/dashboardImages/SearchIconSVG'
import CustomFilter from '../../Dashboard-Components/PersonnelDashboard-Components/PersonnelMembers/CustomFilter/CustomFilter'
import PopUpFilter from '../../Dashboard-Components/PersonnelDashboard-Components/PersonnelMembers/PopUpFilter/PopUpFilter'
import CenterPopUp from '../../Public/PopUp/CenterPopUp'
import DeletePopUpPage from '../../Dashboard-Components/CustomersDashboard-Components/AllCustomersList/DeletePopUp/DeletePopUpPage'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import FullScreenPopUp from '../FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../../Dashboard-Components/PersonnelDashboard-Components/PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import ArrowBottomSVG from '../../../images/dashboardImages/ArrowBottomSVG'
import XSVG from '../../../images/dashboardImages/XSVG'

const SearchBarberMembers = ({
    SelectedMember,
    selectMenuData,
    deleteCustomerHandler,
    deletePopUpToggle,
    setDeletePopUpToggle,
    popUpName,
    searchQuery,
    setSearchQuery,
    InputPlaceHolder,
}) => {
    const {
        isMobile,
        setFilterStatus,
        setSelectedCustomFilter,
        setSidebarMobileZIndex,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [selectPersonnelSetting, setSelectPersonnelSetting] = useState(false)
    const [selected, setSelected] = useState('')
    const [isOpenPopUp, setIsOpenPopUp] = useState(false)
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => setIsMenuOpen((prev) => !prev)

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

    const handleSelectPersonnelSetting = () => {
        setSelectPersonnelSetting((prev) => !prev)
    }

    return (
        <>
            <div
                onClick={(e) => {
                    if (selectPersonnelSetting) handleSelectPersonnelSetting()
                }}
                className={`${selectPersonnelSetting || deletePopUpToggle ? 'OverlayMori' : ''}`}
            ></div>
            <div
                className={`w-full flex ${SelectedMember?.length ? 'flex-col' : ''} gap-4 items-center ${isMobile ? 'bg-transparent mb-4 mt-2' : 'my-5'}`}
            >
                <div className="w-full flex items-center justify-between">
                    <div
                        className={`flex bg-[#F5F5F5] ${isMobile ? 'w-[51%] rounded-[15px]' : 'w-[30%] '} h-[40px] items-center px-3 rounded-[10px] `}
                    >
                        <div className="w-5 h-5">
                            <SearchIconSVG
                                width="20"
                                height="20"
                                className="stroke-[#575757] cursor-pointer"
                            />
                        </div>
                        <input
                            value={searchQuery}
                            onChange={(e) => {
                                setSelectedCustomFilter('')
                                setSearchQuery(e.target.value)
                                setFilterStatus('')
                            }}
                            className={`placeholder:text-[10px] md:placeholder:text-[14px] px-2 bg-transparent placeholder:text-[#808080]`}
                            type="text"
                            placeholder={InputPlaceHolder}
                        />
                    </div>
                    <CustomFilter setSearchQuery={setSearchQuery} />
                </div>
                {SelectedMember?.length ? (
                    <div className="w-full flex items-center justify-between gap-4">
                        <h4 className="flex items-center gap-2 max-md:text-[13px]">
                            <div className="cursor-pointer">
                                <XSVG />
                            </div>{' '}
                            {SelectedMember?.length} {lng('customerSelected')}{' '}
                        </h4>

                        <div
                            className={`bg-[#F8F8F8] text-[12px] relative flex flex-col items-center justify-center w-[170px] h-[42px] rounded-[10px]`}
                        >
                            <button
                                onClick={toggleMenu}
                                className="text-[#292D32] bg-transparent w-full flex justify-between items-center gap-1 rounded-[20px] text-[13px] max-sm:text-[12px] px-4 py-2"
                            >
                                {lng('editGroup')}
                                <span
                                    className={`transform transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : 'rotate-0'}`}
                                >
                                    <ArrowBottomSVG width="15" height="15" />
                                </span>
                            </button>
                            {isMenuOpen && (
                                <ul className="bg-white border border-[#E6E6E6] rounded-[10px] absolute z-[70] w-full top-[52px] px-4 py-2">
                                    <li className="w-full rounded-[10px] cursor-pointer text-[#575757] text-[14px] max-sm:text-[12px] text-center md:text-right">
                                        {lng('blockCustomers')}
                                    </li>
                                </ul>
                            )}
                        </div>

                        <button
                            onClick={() => setDeletePopUpToggle(true)}
                            className="bg-[#FF2055] text-white w-[100px] max-sm:w-[68px] max-sm:text-[12px] h-[38px] rounded-[10px]"
                        >
                            {lng('delete')}
                        </button>
                    </div>
                ) : null}
            </div>
            {/* <div
                className="w-full h-10 md:hidden flex items-center justify-center cursor-pointer text-[#004097] border border-[#004097] rounded-[10px]"
                onClick={handleOpenPopUp}
            >
                {lng('add')}
            </div> */}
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
            {selectPersonnelSetting && (
                <PopUpFilter
                    popUpName={popUpName}
                    selectMenuData={selectMenuData}
                    title={lng('filter')}
                    selectLabel={lng('status')}
                    handleSelectPersonnelSetting={handleSelectPersonnelSetting}
                />
            )}
            {deletePopUpToggle && (
                <CenterPopUp>
                    <DeletePopUpPage
                        setDeletePopUpToggle={setDeletePopUpToggle}
                        deleteCustomerHandler={deleteCustomerHandler}
                    />
                </CenterPopUp>
            )}
        </>
    )
}

export default SearchBarberMembers
