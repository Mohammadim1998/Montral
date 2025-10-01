import Image from 'next/image'
import { useContext, useState } from 'react'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import CustomersBanner from '../../../../images/dashboardImages/CustomersBanner.png'
import UploadFilePopUpPage from '@src/FrontHelpers/components/Public/FileUploadPopUp/UploadFilePopUpPage'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const Banner = ({ list, customerPage, btnTitle }) => {
    const lng = FrontLang('dashboard')
    const { userRole, userAccess } = useContext(BusinessDashboard)

    const [step, setStep] = useState(1)
    const [csvData, setCsvData] = useState({
        mainData: [],
        filteredData: [],
        ErrorList: [],
    })
    const [isOpenUploadAllCustomer, setIsOpenUploadAllCustomer] =
        useState(false)

    const handleOpenUploadAllCustomer = () => {
        setIsOpenUploadAllCustomer((prev) => !prev)
        setStep(1)
    }

    return (
        <>
            <div className="w-full h-[220px] sm:h-[245px] md:h-[270px] lg:h-[300px] bg-[#ECE9F9] rounded-[16px] flex justify-between items-center mt-5">
                <div className="w-[75%] h-full px-3 sm:px-10 py-5 flex flex-col justify-around items-start">
                    <h3
                        className={`font-bold text-[#292D32] whitespace-nowrap text-[14px] sm:text-[17px] md:text-[20px]`}
                    >
                        {lng('importList')} {list}
                    </h3>
                    <p
                        className={`text-[#575757] text-[12px] lg:text-[16px] line-clamp-2 sm:line-clamp-none`}
                    >
                        {lng('list')} {list}{' '}
                        {lng('signUpInMinutesToSaveOnNewCustomerFeesFor')}{' '}
                        {list}{' '}
                        {lng('avoidYourCurrentSituationWhenBookingOnMarket')}
                    </p>
                    
                        <button
                            className={`bg-primary rounded-[48px] text-white font-semibold py-[12px] px-[20px] text-[14px] lg:text-[18px] whitespace-nowrap`}
                            onClick={() => {
                                customerPage
                                    ? handleOpenUploadAllCustomer()
                                    : null
                            }}
                        >
                            {btnTitle || lng('startNow')}
                        </button>
                    
                </div>
                <div className="w-[350px] bg-[#F9A82880] h-full relative overflow-hidden rounded-tr-[200px] rounded-l-[10px]">
                    <div className="flex justify-end p-3 cursor-pointer">
                        <CloseCircle
                            width="25"
                            height="25"
                            stroke="#222E44"
                            className="absolute left-2 top-2"
                        />
                    </div>
                    <div>
                        <Image
                            src={CustomersBanner}
                            alt="banner"
                            className="absolute left-5 -bottom-6 md:bottom-0"
                            width={339}
                            height={339}
                        />
                    </div>
                </div>
            </div>
            {isOpenUploadAllCustomer && customerPage && (
                <UploadFilePopUpPage
                    setStep={setStep}
                    smallTitle={step <= 2 ? lng('CustomersList') : ''}
                    title={lng('uploadCustomersList')}
                    description={lng(
                        'uploadYourExcelFileOrDownloadSampleExcelFileAndAfterEnteringYourInformationUploadFile'
                    )}
                    step={step}
                    csvData={csvData}
                    setCsvData={setCsvData}
                    handleOpenUploadAllCustomer={handleOpenUploadAllCustomer}
                    isBanner={true}
                />
            )}
        </>
    )
}

export default Banner
