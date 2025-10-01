import { useContext, useEffect, useState } from 'react'
// components
import SearchBarberMembers from '../../../Public/SearchBar/SearchBarberMembers'
import CustomerMemberPage from '../AllCustomersList/CustomerMembers/CustomerMemberPage'
import UploadFilePopUpPage from '../../../Public/FileUploadPopUp/UploadFilePopUpPage'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// image
import backImg from '../../../../../../public/menu3.jpg'
import Image from 'next/image'
import { useDispatch, useSelector } from 'react-redux'
import { getOrdersAction } from '../../../../redux/UserPanel/Orders/OrdersActions'
import { salonDeleteSomeCustomersAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

function CanceledCustomersPage({
    title,
    customerPanelHandler,
    customerPanelToggle,
    searchQuery,
    setSearchQuery,
    CustomerNameHandler,
    CustomerJoinTimeHandler,
}) {
    const { salonID, isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const dispatch = useDispatch()

    useEffect(() => {
        const Data = { salonID }
        dispatch(getOrdersAction(Data))
    }, [])

    const Orders = useSelector((state) => state.CrmOrdersReducer.Orders)
    const filteredOrders = Orders?.filter(
        (item) => item.status?.toLowerCase() === 'cancel'
    )

    const [deletePopUpToggle, setDeletePopUpToggle] = useState(false)
    const [SelectedMember, setSelectedMember] = useState([])
    const [fileUploadPopUpToggle, setFileUploadPopUpToggle] = useState(false)
    const [step, setStep] = useState(1)

    const finishPopUpHandsler = () => {
        setFileUploadPopUpToggle(false)
        setStep(0)
    }
    const deleteCustomerHandler = () => {
        const selectedMembersIds = SelectedMember.map((item) => item.userID)
        const ReqData = {
            salonID: salonID,
            body: {
                CustomerIds: selectedMembersIds,
            },
        }
        console.log(ReqData)
        // dispatch(salonDeleteSomeCustomersAction(ReqData))
        setSelectedMember([])
        setDeletePopUpToggle(false)
    }

    const selectMenuData = [
        { id: 'AllCustomers', title: lng('AllCustomers') },
        { id: 'BitifoCustomer', title: lng('BitifoCustomer') },
        { id: 'SalonCustomer', title: lng('SalonCustomer') },
    ]

    return (
        <div className="w-full px-8 gap-8 flex flex-col">
            <div
                onClick={customerPanelHandler}
                className={`${customerPanelToggle ? 'OverlayMori' : ''}`}
            ></div>
            <div
                className={`h-[320px] bg-[#5D38DE1A] rounded-[10px] flex
                ${isMobile ? 'hidden' : ''}
                `}
            >
                <div></div>
                <div></div>
                {/* <Image src={backImg} width={1115} height={320} alt="" /> */}
            </div>
            <div>
                <SearchBarberMembers
                    selectMenuData={selectMenuData}
                    popUpName={'customer'}
                    SelectedMember={SelectedMember}
                    deleteCustomerHandler={deleteCustomerHandler}
                    deletePopUpToggle={deletePopUpToggle}
                    setDeletePopUpToggle={setDeletePopUpToggle}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    InputPlaceHolder={lng('searchForCustomers')}
                />
            </div>
            <div>
                <CustomerMemberPage
                    page={'canceledCustomers'}
                    SelectedMember={SelectedMember}
                    setSelectedMember={setSelectedMember}
                    CustomersData={filteredOrders}
                    searchQuery={searchQuery}
                    canceledPage
                    customerPanelHandler={customerPanelHandler}
                    CustomerNameHandler={CustomerNameHandler}
                    CustomerJoinTimeHandler={CustomerJoinTimeHandler}
                />
            </div>
            {fileUploadPopUpToggle && step === 1 && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    smallTitle={lng('CustomersList')}
                    title={lng('uploadCustomersList')}
                    description={lng(
                        'uploadYourExcelFileOrDownloadSampleExcelFileAndAfterEnteringYourInformationUploadFile'
                    )}
                    step={step}
                />
            )}
            {fileUploadPopUpToggle && step === 2 && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    smallTitle={lng('CustomersList')}
                    title={lng('uploadCustomersList')}
                    description={lng(
                        'uploadYourExcelFileOrDownloadSampleExcelFileAndAfterEnteringYourInformationUploadFile'
                    )}
                    step={step}
                />
            )}
            {fileUploadPopUpToggle && step === 3 && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    title="بررسی لیست"
                    step={step}
                />
            )}
            {fileUploadPopUpToggle && step === 4 && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    title={lng('CustomersList')}
                    step={step}
                />
            )}
            {fileUploadPopUpToggle && step === 5 && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    step={step}
                    setFileUploadPopUpToggle={setFileUploadPopUpToggle}
                    finishPopUpHandler={finishPopUpHandler}
                />
            )}
        </div>
    )
}

export default CanceledCustomersPage
