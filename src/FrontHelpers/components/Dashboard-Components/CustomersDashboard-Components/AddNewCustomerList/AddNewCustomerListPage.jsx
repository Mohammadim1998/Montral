import { useContext, useRef, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// components
import Input from '../../../../SystemDesign/Input'
import MessageSvg from '../../../../images/dashboardImages/MessageSvg'
import CalandarSmall from '../../../../images/dashboardImages/CalandarSmall'
import EditOutLineSVG from '../../../../images/dashboardImages/EditOutLineSVG'
import FileUploadSection from '../../../Public/FileUploadPopUp/UploadFilePopUpChildrens/FileUploadSection'
import ProfileAddSVG from '../../../../images/dashboardImages/ProfileAddSVG'
// style
import './AddNewCustomerList.css'
// REDUX
import { useDispatch } from 'react-redux'
import { salonAddCustomerAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const AddNewCustomerListPage = ({
    handleSelectedCustomerItem,
    csvData,
    setCsvData,
}) => {
    const { salonID } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const fileInputRef = useRef()
    const [step, setStep] = useState(1)
    const [customerForm, setCustomerForm] = useState({
        FirstName: '',
        LastName: '',
        PhoneNumber: '',
        email: '',
        images: '',
    })

    const { FirstName, LastName, PhoneNumber, images, email } = customerForm
    const dispatch = useDispatch()

    const submitHandler = () => {
        if (!FirstName || !LastName || !email || !PhoneNumber) return
        // const formData = new FormData()
        // for (let i in customerForm) {
        //     formData.append(i, customerForm[i])
        // }
        const Data = {
            body: {
                FirstName,
                LastName,
                PhoneNumber,
            },
            salonID,
        }

        dispatch(salonAddCustomerAction(Data))
        handleSelectedCustomerItem('ListOfCustomers')
    }

    const changeHandler = (e) => {
        const { name, value } = e.target
        if (name !== 'images') {
            setCustomerForm({
                ...customerForm,
                [name]: value,
            })
        } else {
            setCustomerForm({
                ...customerForm,
                [name]: e.target.files[0],
            })
        }
    }

    if (step === 4) {
        return (
            <div className="flex justify-center w-full items-center mx-auto">
                <FileUploadSection
                    csvData={csvData}
                    setStep={setStep}
                    step={step}
                    componentName={'addCustomersList'}
                />
            </div>
        )
    } else {
        return (
            <div
                div
                className={
                    'container relative w-[90%] px-6 py-8 h-[600px] flex m-auto rounded-[20px] my-10'
                }
            >
                <div className="w-1/2 flex flex-col justify-center items-center ">
                    <div className="w-full h-[216px] gap-8 items-center flex px-6 flex-col">
                        <p>لیست مشتریان</p>
                        <p className="text-[36px] font-bold leading-[36px]">
                            بارگذاری فایل مشتریان
                        </p>
                        <p className="text-[#222E44CC] text-[16px]">
                            فایل اکسل خود را بارگذاری کنید و یا نمونه فایل اکسل
                            را دانلود کنید و  بعد از وارد کردن اطلاعات خود
                            عملیات بارگذاری فایل را انجام دهید.
                        </p>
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
                    <FileUploadSection
                        csvData={csvData}
                        setCsvData={setCsvData}
                        step={step}
                        setStep={setStep}
                        componentName={'addCustomersList'}
                    />
                </div>

                <div className="w-[2px] h-full bg-[#222E4466]"></div>

                <div className="w-1/2 flex flex-col items-center pr-6 ">
                    <div className="flex justify-between w-full">
                        <div className="bg-[#5D38DE33] flex items-center justify-center w-[40px] h-[40px] rounded-full ">
                            <CalandarSmall width={24} height={24} />
                        </div>
                        <div>
                            <EditOutLineSVG width={40} height={40} />
                        </div>
                    </div>
                    <div className="flex flex-col w-full gap-8 justify-center items-center my-10 mx-auto">
                        {/* <ProfileAddSVG width={60} height={60} /> */}
                        <div className=" flex justify-center relative mt-5 mb-2">
                            <img
                                src={'/icon/page/user-cirlce-add.png'}
                                onClick={() => fileInputRef?.current.click()}
                                alt="uploadImage"
                                className="object-fill w-[72px] h-[72px] mx-auto cursor-pointer"
                            />

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={(e) => changeHandler(e)}
                                id="upload_file"
                                className="hidden"
                                name="images"
                            />
                        </div>
                        <Input
                            type="text"
                            name="FirstName"
                            value={customerForm.FirstName}
                            changeInputHandler={(e) => changeHandler(e)}
                            placeholder={lng('name')}
                        />
                        <Input
                            type="text"
                            name="LastName"
                            value={customerForm.LastName}
                            changeInputHandler={(e) => changeHandler(e)}
                            placeholder={lng('lastName')}
                        />
                        <Input
                            type="number"
                            name="PhoneNumber"
                            value={customerForm.PhoneNumber}
                            changeInputHandler={(e) => changeHandler(e)}
                            placeholder={lng('phoneNumber')}
                        />
                        <Input
                            type="text"
                            name="email"
                            value={customerForm.email}
                            changeInputHandler={(e) => changeHandler(e)}
                            placeholder={lng('email')}
                        />
                        <div className="flex gap-8">
                            <div className="bg-[#ffffff] flex items-center justify-center w-[40px] h-[40px] rounded-full">
                                <ProfileAddSVG width={24} height={24} />
                            </div>
                            <div className="bg-[#ffffff] flex items-center justify-center w-[40px] h-[40px] rounded-full">
                                <MessageSvg stroke="#5D38DE" />
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={submitHandler}
                        className="w-[153px] mb-[30px] h-[48px] bg-[#CFC8EB] rounded-[20px]"
                    >
                        {lng('add')}
                    </button>
                </div>
            </div>
        )
    }
}

export default AddNewCustomerListPage
