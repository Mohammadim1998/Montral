import { useContext, useState } from 'react'
// components
import SearchBarberMembers from '../../../Public/SearchBar/SearchBarberMembers'
import CustomerMemberPage from './CustomerMembers/CustomerMemberPage.jsx'
// image
import Add from '../../../../images/dashboardImages/Add'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
//  useSelector } from 'react-redux'
import { salonDeleteSomeCustomersAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { useDispatch } from 'react-redux'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import Banner from '../../ServicesDashboard-Components/ServicesDashboard/Banner'
import OutputSmallMenu from '../../SystemDesign/SmallSelectMenu/OutputSmallMenu'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import NewCustomerPopUp from '../NewCustomerPopUp/NewCustomerPopUp'

function ListOfAllCustomersPage({
    customerPanelHandler,
    customerPanelToggle,
    searchQuery,
    setSearchQuery,
    CustomerNameHandler,
    CustomerJoinTimeHandler,
    flag,
    setIsOpenFullPopUp,
}) {
    const { salonID, isMobile, userRole, userAccess } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [deletePopUpToggle, setDeletePopUpToggle] = useState(false)
    const [SelectedMember, setSelectedMember] = useState([])
    const [newClientPopUp, setNewClientPopUp] = useState(false)
    const dispatch = useDispatch()

    const handleOpenPopUp = () => {
        handlePopUp()
    }
    const deleteCustomerHandler = () => {
        const selectedMembersIds = SelectedMember.map((item) => item._id)

        const ReqData = {
            salonID: salonID,
            body: {
                CustomerIds: selectedMembersIds,
            },
        }

        dispatch(salonDeleteSomeCustomersAction(ReqData))
        setSelectedMember([])

        setDeletePopUpToggle(false)
    }

    const selectMenuData = [
        { id: '1', title: lng('AllCustomers') },
        { id: '2', title: lng('BitifoCustomer') },
        { id: '3', title: lng('SalonCustomer') },
    ]

    const handlePopUp = () => {
        setNewClientPopUp((prev) => !prev)
    }
    const hasFullAccess =
        userRole === 'owner' ||
        (userRole === 'specialist' && userAccess === 'fullAccess')
    return (
        <>
            <div
                className={`w-full relative flex flex-col
                ${isMobile ? 'p-3 h-full gap-2 ' : 'pr-8'}
                ${isMobile && customerPanelToggle ? 'hidden' : ''}
                `}
            >
                <div
                    onClick={customerPanelHandler}
                    className={`${customerPanelToggle ? 'OverlayMori' : ''}`}
                ></div>
               {hasFullAccess &&  <Banner list={lng('customers')} customerPage={true} />}
                {!isMobile && (
                    <div
                        className={`flex justify-between bg-[#EBF4FF] items-center py-[16px] px-[24px] mb-4 mt-8 rounded-[10px] ${isMobile ? 'w-full' : ''}`}
                    >
                        <h3 className="text-[22px] text-[#292D32] font-semibold">
                            {lng('ListOfCustomers')}
                        </h3>
                        {(userRole === 'owner' ||
                            (userRole === 'specialist' &&
                                userAccess === 'fullAccess')) && (
                            <div className="flex items-center gap-2">
                                <OutputSmallMenu />

                                <button
                                    onClick={() => {
                                        handlePopUp()
                                    }}
                                    className="bg-primary text-mainWhite py-2 rounded-[10px] w-[108px] text-[12px] lg:text-[16px] whitespace-nowrap"
                                >
                                    {lng('add')}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                <SearchBarberMembers
                    selectMenuData={selectMenuData}
                    InputPlaceHolder={lng('searchForCustomers')}
                    popUpName={'customer'}
                    SelectedMember={SelectedMember}
                    deleteCustomerHandler={deleteCustomerHandler}
                    deletePopUpToggle={deletePopUpToggle}
                    setDeletePopUpToggle={setDeletePopUpToggle}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                <CustomerMemberPage
                    page={'allCustomersList'}
                    SelectedMember={SelectedMember}
                    setSelectedMember={setSelectedMember}
                    searchQuery={searchQuery}
                    customerPanelHandler={customerPanelHandler}
                    CustomerNameHandler={CustomerNameHandler}
                    CustomerJoinTimeHandler={CustomerJoinTimeHandler}
                    flag={flag}
                />
                <div
                    className={`flex
                ${isMobile ? '' : 'hidden'}
                items-center gap-3`}
                >
                    <button
                        onClick={handleOpenPopUp}
                        className={`cursor-pointer  ${isMobile ? 'bg-white ml-2 text-primary border-[1px] border-primary fixed bottom-[16%] left-2 p-1 rounded-[20px] w-[160px] h-[35px] hover:bg-primary hover:text-mainWhite' : 'bg-primary text-mainWhite p-2 rounded-[20px] w-[150px] h-[40px]'}`}
                    >
                        {isMobile ? (
                            <div className="flex gap-2 items-center justify-center whiteColor">
                                <Add width="25" height="25" stroke="#004096 " />
                                <span className="text-[13px] ">
                                    {lng('newCustomer')}
                                </span>
                            </div>
                        ) : (
                            <span>{lng('add')}</span>
                        )}
                    </button>
                </div>
            </div>
            {newClientPopUp && (
                <FullScreenPopUp>
                    <NewCustomerPopUp ClosePopUpHandler={handlePopUp} />
                </FullScreenPopUp>
            )}
        </>
    )
}

export default ListOfAllCustomersPage
