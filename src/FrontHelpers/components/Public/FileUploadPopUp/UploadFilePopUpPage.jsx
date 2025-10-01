// components
import { useContext } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import SuccessfulUploadPopUpPage from './UploadFilePopUpChildrens/SuccessfulUploadPopUpPage'
import FileUploadSection from './UploadFilePopUpChildrens/FileUploadSection'
import CloseCircle from '../../../images/dashboardImages/CloseCircle'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import ArrowLeftSVG from '../../../images/clientImages/SVGImages/ArrowLeftSVG'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import { salonAddCustomerAction } from '../../../redux/UserPanel/Salon/SalonUserPanelAction'

const UploadFilePopUpPage = ({
    smallTitle,
    step,
    setStep,
    title,
    description,
    setFileUploadPopUpToggle,
    csvData,
    setCsvData,
    handleOpenUploadAllCustomer,
    handleOpenPopUp,
    isBanner,
}) => {
    const { salonID, setRefreshCRM, csvFilteredContextData } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()

    const changeStepPopUp = async () => {
        if (step === 1 && csvData.filteredData?.length > 0) return
        if (step === 4) handleStep4()
        setStep(++step)
    }

    const handleStep4 = async () => {
        setTimeout(async () => {
            const DATA = {
                body: {
                    isImport: true,
                    userListArr: csvFilteredContextData,
                },
                salonID,
            }
            dispatch(salonAddCustomerAction(DATA))
            await setStep(5)
            await setRefreshCRM((prev) => !prev)
        }, 100)
        toast.info(lng('addingCustomers'))
    }

    return (
        <div className="fixed flex items-center !z-[100] top-0 left-0 w-full h-screen overflow-y-auto bg-[#EBECF0] py-10">
            {step < 5 ? (
                <div
                    className={`rounded-[20px] relative justify-between flex items-end flex-col p-12 max-lg:p-8 max-w-[645px] w-[50%] max-lg:w-[70%] h-[90%] my-4 overflow-y-auto bg-[#EBECF0] shadow-2xl m-auto`}
                >
                    <div className="flex flex-col px-7 gap-[40px] items-center w-full">
                        <div className="left-7 top-3 absolute">
                            <span
                                onClick={handleOpenUploadAllCustomer}
                                className="cursor-pointer"
                            >
                                <CloseCircle
                                    width={34}
                                    stroke={'black'}
                                    height={34}
                                />
                            </span>
                        </div>
                        <div className="h-4 w-full max-lg:mt-6 my-5 rounded-2xl flex flex-row-reverse bg-[#E8EAEE] border border-[#222E441A] overflow-hidden">
                            <div
                                className={`h-full w-1/5 ${step == 2 && 'w-2/5'} ${step == 3 && 'w-3/5'} ${step == 4 && 'w-4/5'} bg-primary rounded-2xl`}
                            ></div>
                        </div>
                        {/* <div className="border-[2px] mt-[40px] flex justify-end rounded-[20px] border-[#222E441A] w-[550px] h-[16px]">
                                <ProgressBar step={step} />
                            </div> */}
                    </div>
                    <div className="flex flex-col gap-[72px] items-center w-full">
                        <div className="flex flex-col text-center gap-[50px] items-center mx-auto w-full">
                            <div className="flex flex-col items-center gap-[50px] w-full">
                                <div className="text-center  flex gap-[32px] flex-col justify-between max-h-[200px]">
                                    {step == 1 || step == 2 ? (
                                        <p className="md:text-[20px] text-[#2F2E41]">
                                            {smallTitle}
                                        </p>
                                    ) : null}
                                    <p className="text-[36px] max-md:text-[26px] text-[#2F2E41] font-bold mt-4">
                                        {step === 3
                                            ? lng('checkList')
                                            : step === 4
                                              ? lng('CustomersList')
                                              : title}
                                    </p>
                                    {step == 1 || step == 2 ? (
                                        <p className="text-[#222E44CC] max-md:text-[12px]">
                                            {description}
                                        </p>
                                    ) : null}

                                    {step === 1 ? (
                                        <div className="mt-[-25px]">
                                            <a
                                                href="/api/download"
                                                download="customers_sample.csv"
                                                className="text-primary text-[20px] hover:underline transition-all"
                                            >
                                                {lng('downloadExampleFile')}
                                            </a>
                                        </div>
                                    ) : null}
                                </div>
                                <FileUploadSection
                                    csvData={csvData}
                                    setCsvData={setCsvData}
                                    setStep={setStep}
                                    step={step}
                                    componentName="uploadFilePopUp"
                                />
                            </div>
                        </div>
                    </div>

                    {step < 5 && step !== 1 ? (
                        <div>
                            <button
                                onClick={changeStepPopUp}
                                className="bg-primary py-[8px] w-[154px] mt-4 h-10 rounded-[10px] flex items-center gap-2 justify-center text-white"
                            >
                                {lng('nextStep')} <ArrowLeftSVG />
                            </button>
                        </div>
                    ) : null}
                </div>
            ) : (
                <SuccessfulUploadPopUpPage
                    successfulMessage={`${csvData.filteredData?.length} ${lng('customerAddedToYourList')}`}
                    setFileUploadPopUpToggle={setFileUploadPopUpToggle}
                    handleOpenUploadAllCustomer={handleOpenUploadAllCustomer}
                    handleOpenPopUp={handleOpenPopUp}
                    isBanner={isBanner}
                />
            )}
        </div>
    )
}

export default UploadFilePopUpPage
