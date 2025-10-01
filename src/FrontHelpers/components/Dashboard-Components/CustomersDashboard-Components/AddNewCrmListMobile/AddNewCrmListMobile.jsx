import { useContext, useState } from 'react'
// components
import FileUploadSection from '../../../Public/FileUploadPopUp/UploadFilePopUpChildrens/FileUploadSection'
// redux
import ProgressBar from '../../../Public/ProgressBar/ProgressBar'
import ArrowLeftIconSVG from '../../../../images/dashboardImages/ArrowLeftIconSVG'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const AddNewCrmListMobile = ({
    handleSelectedCustomerItem,
    csvData,
    setCsvData,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [step, setStep] = useState(1)

    const stepHandler = () => {
        setStep((prev) => (prev += 1))
        if (step >= 6) return
    }
    console.log(step)
    return (
        <div
            div
            className={
                'w-full relative px-6 py-2 flex flex-col min-h-[77svh] justify-between rounded-[20px]'
            }
        >
            <div className="">
                <div
                    onClick={() => handleSelectedCustomerItem('')}
                    className="py-2 flex w-full justify-end"
                >
                    <CloseCircle stroke="black" width={24} />
                </div>
                <div className="border-[2px] flex justify-end bg-[#222E441A] rounded-[20px] border-[#222E441A] w-full h-[8px]">
                    <ProgressBar step={step} />
                </div>
                <div className="mt-2 gap-2 flex flex-col">
                    {step === 1 ? (
                        <>
                            <p>وارد کردن لیست مشتریان</p>
                            <p className="text-[16px] font-bold leading-[36px]">
                                بارگذاری فایل مشتریان
                            </p>
                            <p className="text-[#222E44CC] text-[12px]">
                                فایل اکسل خود را بارگذاری کنید و یا نمونه فایل
                                اکسل را دانلود کنید و  بعد از وارد کردن اطلاعات
                                خود عملیات بارگذاری فایل را انجام دهید.
                            </p>
                        </>
                    ) : null}
                    {step === 5 && (
                        <div className="w-full  gap-8 items-center flex px-6 flex-col">
                            <div className="w-full flex flex-col justify-center px-2 h-[102px] bg-[#03A65A] rounded-[32px]">
                                <p className="text-[24px] text-white">
                                    {lng('uploadedSuccessfully')}
                                </p>
                            </div>
                            <button
                                onClick={() =>
                                    handleSelectedCustomerItem(
                                        'ListOfCustomers'
                                    )
                                }
                                className="bg-[#03A65A] text-[20px] flex items-center justify-center p-[8px] rounded-[20px] text-white w-full h-[42px]"
                            >
                                {lng("accept")}
                            </button>
                        </div>
                    )}
                </div>
                <div>
                    <FileUploadSection
                        csvData={csvData}
                        setCsvData={setCsvData}
                        step={step}
                        setStep={setStep}
                        handleSelectedCustomerItem={handleSelectedCustomerItem}
                        componentName={'addCustomersList'}
                    />
                </div>
            </div>

            <div className={`flex items-center ${step === 4 ? 'hidden' : ''}`}>
                <button
                    onClick={stepHandler}
                    className="w-full flex justify-end items-center mb-[30px] text-white h-[48px] bg-primary rounded-[20px]"
                >
                    <div className="w-[63%] px-4 flex items-center justify-between">
                        {lng('nextStep')}
                        <div className="">
                            <ArrowLeftIconSVG stroke="white" width={10} />
                        </div>
                    </div>
                </button>
            </div>
        </div>
    )
}

export default AddNewCrmListMobile
