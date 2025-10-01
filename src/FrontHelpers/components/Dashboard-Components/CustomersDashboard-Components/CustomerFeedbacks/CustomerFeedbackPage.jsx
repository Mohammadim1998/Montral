import { useContext, useState } from 'react'
// components
import SearchBarberMembers from '../../../Public/SearchBar/SearchBarberMembers'
import CustomerMemberPage from '../AllCustomersList/CustomerMembers/CustomerMemberPage'
import UploadFilePopUpPage from '../../../Public/FileUploadPopUp/UploadFilePopUpPage'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// image
import backImg from '../../../../../../public/menu3.jpg'
import Image from 'next/image'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

function CustomerFeedbackPage({
    title,
    customerPanelHandler,
    customerPanelToggle,
    searchQuery,
    setSearchQuery,
    CustomerNameHandler,
    CustomerJoinTimeHandler,
}) {
    const { isMobile, setFilterStatus, filterStatus, finalData } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [deletePopUpToggle, setDeletePopUpToggle] = useState(false)
    const [SelectedMember, setSelectedMember] = useState([])
    const [fileUploadPopUpToggle, setFileUploadPopUpToggle] = useState(false)
    const [step, setStep] = useState(1)

    const deleteCustomerHandler = () => {
        if (SelectedMember.length > 1) {
            dispatch(salonDeleteSomeCustomersAction(ReqData))
            setSelectedMember([])
            console.log('first')
        } else {
            dispatch(salonDeleteCustomerAction(ReqData))
            setSelectedMember([])
            console.log('second')
        }
        setToggle((prev) => !prev)

        dispatch(getSalonCRM(ReqData))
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
                    setFilterStatus={setFilterStatus}
                    setSearchQuery={setSearchQuery}
                />
            </div>
            <div>
                <CustomerMemberPage
                    page={'customerFeedbacks'}
                    filterStatus={filterStatus}
                    SelectedMember={SelectedMember}
                    setSelectedMember={setSelectedMember}
                    searchQuery={searchQuery}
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

export default CustomerFeedbackPage
