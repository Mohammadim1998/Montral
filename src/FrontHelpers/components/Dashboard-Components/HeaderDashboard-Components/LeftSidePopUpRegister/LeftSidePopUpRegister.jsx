import { useContext, useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import ImageDiscuss from '../../HeaderDashboard-Components/ImageDiscuss/ImageDiscuss'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CircleProgressBar from '../../../Public/CircleProgressBar/CircleProgressBar'
import AddCustomerSVG from '../../../../images/dashboardImages/AddCustomerSVG'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import { getUserSalons } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import UploadFilePopUpPage from '../../../Public/FileUploadPopUp/UploadFilePopUpPage'

const LeftSidePopUpRegister = ({ handleOpenPopUp }) => {
    const {
        isMobile,
        FeatureDataCompleteRegister,
        setIsOpen,
        isOpen,
        setSelectedItemSide,
    } = useContext(BusinessDashboard)

    const lng = FrontLang('dashboard')
    const container = useRef()

    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getUserSalons())
    }, [])

    const [selectItemCompleteRegister, setSelectItemCompleteRegister] =
        useState('addTheAddress')
    const [isOpenUploadAllCustomer, setIsOpenUploadAllCustomer] =
        useState(false)
    const [step, setStep] = useState(1)

    const handleSelectItemCompleteRegister = (title) => {
        setSelectItemCompleteRegister(title)
        // اینجا باید بسته بشه پاپ آپ
    }

    const handleCloseFullPopUp = () => {
        setSelectItemCompleteRegister(null)
        if (container.current && container.current.parentNode) {
            const parent = container.current.parentNode
            const prevSibling = parent.previousElementSibling
            if (prevSibling) {
                prevSibling.style.zIndex = '55'
            }
            parent.style.zIndex = '60'
        }
        setIsOpen(!isOpen)
    }

    const handleOpenUploadAllCustomer = () => {
        setIsOpenUploadAllCustomer((prev) => !prev)
        setStep(1)
    }

    const [csvData, setCsvData] = useState({
        mainData: [],
        filteredData: [],
        ErrorList: [],
    })

    useEffect(() => {
        if (
            selectItemCompleteRegister ===
            'تکمیل پروفایل و اطلاعات سالن زیبایی شما'
        ) {
            handleOpenPopUp()
            setSelectedItemSide('profile')
        } else if (
            selectItemCompleteRegister ===
            'اضافه کردن لیست خدمات سالن زیبایی شما'
        ) {
            handleOpenPopUp()
            setSelectedItemSide('services')
        } else if (
            selectItemCompleteRegister === 'اضافه کردن پرسنل سالن زیبایی شما'
        ) {
            handleOpenPopUp()
            setSelectedItemSide('members')
        }
    }, [selectItemCompleteRegister])

    return (
        <>
            <div
                className={`mx-auto h-full ${isMobile ? 'fixed w-full' : 'p-3 w-[90%] relative z-50'}`}
                ref={container}
            >
                {!isMobile && (
                    <div
                        onClick={handleOpenPopUp}
                        className="block fixed z-10 left-5 cursor-pointer"
                    >
                        <CloseCircle width="30" height="30" stroke="#00347A" />
                    </div>
                )}
                {isMobile && (
                    <div
                        onClick={handleOpenPopUp}
                        className="block fixed z-10 left-2 top-2 cursor-pointer"
                    >
                        <CloseCircle width="24" height="24" stroke="#00347A" />
                    </div>
                )}
                <div
                    className={`bg-[#00347A] ${isMobile ? 'h-[90px]' : 'rounded-[1.25rem] h-[140px]'} w-full flex items-center mt-10`}
                >
                    {isMobile ? (
                        <CircleProgressBar
                            circleWidth="80"
                            radius="22"
                            strokeWidth="8"
                            fontSize="10"
                            FeatureDataCompleteRegister={
                                FeatureDataCompleteRegister
                            }
                            register={true}
                        />
                    ) : (
                        <CircleProgressBar
                            circleWidth="120"
                            radius="38"
                            strokeWidth="14"
                            fontSize="18"
                            FeatureDataCompleteRegister={
                                FeatureDataCompleteRegister
                            }
                            register={true}
                        />
                    )}

                    <div className="lg:pr-3">
                        <p className="text-lightWhite lg:text-center text-[12px] md:text-[14px] lg:text-[16px] xl:text-[24px] leading-[1.9375rem]">
                            {lng('CompletedProfile')}
                        </p>
                        <p
                            className={`text-lightWhite text-[11px] lg:text-[12px] xl:text-[16px] bg-[#FDF6F61A] px-[.5rem] py-[.5rem] rounded-[1.25rem] leading-[1.55rem] ${isMobile ? '' : 'mt-5'}`}
                        >
                            {
                                FeatureDataCompleteRegister.filter(
                                    (item) => item.status == true
                                ).length
                            }{' '}
                            {lng('theLevel')}
                        </p>
                    </div>
                    {!isMobile && <ImageDiscuss />}
                </div>
                <ul
                    className={`mt-[30px] ${isMobile ? 'w-[92%] mx-3' : 'w-[70%]'}`}
                >
                    {FeatureDataCompleteRegister.map((item) => (
                        <li
                            key={item.ID}
                            onClick={(e) => {
                                handleSelectItemCompleteRegister(item.title)
                            }}
                            className={`w-full min-h-[45px] text-[#2E2B2B] hover:bg-primaryLess ${selectItemCompleteRegister === item.title ? 'bg-[#5D38DE66] border-primary' : 'bg-transparent'} cursor-pointer mt-2 lg:mt-6 flex items-center gap-3 px-[10px] border-[2px] border-[#2E2B2B4D] rounded-[20px] text-[12px] md:text-[12px] lg:text-[16px] bg-mainWhite`}
                        >
                            <div
                                className={`circleComplete w-[1.25rem] h-[1.25rem] rounded-full border-[1px] border-[#2E2B2B] ${item.status ? 'bg-[#6AE9D3]' : 'bg-transparent'}`}
                            ></div>
                            {item.title === ''}
                            <p>{item.title}</p>
                        </li>
                    ))}
                </ul>
                <div
                    onClick={handleOpenUploadAllCustomer}
                    className={`flex gap-6 cursor-pointer hover:bg-primaryLess ${isMobile ? 'w-[92%] mx-3 my-1' : 'w-[70%] my-4'} items-center min-h-fit p-[.625rem] border-[2px] border-[#2E2B2B4D] rounded-[.625rem] text-[.8125rem]`}
                >
                    <div>
                        <AddCustomerSVG width={56} height="56" />
                    </div>
                    <div className="flex-col justify-center">
                        <p className="text-[1rem]">
                            {lng('importCustomerList')}
                        </p>
                        <p className="text-[#222E44A1] hidden lg:block text-[.875rem]">
                            {lng('importCustomerListText')}
                        </p>
                    </div>
                </div>
                <div className="w-full h-[1px] bg-midSlate mx-2 my-2 lg:my-6"></div>
                <div
                    className={`w-[200px] cursor-pointer ${isMobile ? 'm-4' : 'm-2'}`}
                >
                    <p className="text-[16px]">{lng('doYouNeedHelp')}</p>
                    <div className="flex justify-center gap-[1rem] items-center w-full h-[2.1875rem] mt-2 bg-primary text-mainWhite p-[.3125rem] rounded-[.625rem] text-center">
                        <p className="text-[14px] text-center">
                            {lng('moreTips')}
                        </p>
                    </div>
                </div>
            </div>
            {isOpenUploadAllCustomer && (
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
                    handleOpenPopUp={handleOpenPopUp}
                />
            )}
        </>
    )
}

export default LeftSidePopUpRegister
