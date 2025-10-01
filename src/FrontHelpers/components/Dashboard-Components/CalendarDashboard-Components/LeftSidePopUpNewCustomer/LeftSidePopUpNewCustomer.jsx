import React, { useState, useRef, useEffect, useContext } from 'react'
import ArrowRightCircleSVG from '../../../../images/dashboardImages/ArrowRightCircleSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import Input from '../../../../SystemDesign/Input'
import { useDispatch, useSelector } from 'react-redux'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
import {
    getSalonCRM,
    salonAddCustomerAction,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { useRouter } from 'next/navigation'
import SmallMenuSidebar from '../../PersonnelDashboard-Components/PupUpNewMembership/SmallMenuSidebar/SmallMenuSidebar'
import Branch from '../../PersonnelDashboard-Components/PupUpNewMembership/Branch/Branch'
import SettingsPersonnel from '../../PersonnelDashboard-Components/PupUpNewMembership/SettingsPersonnel/SettingsPersonnel'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const LeftSidePopUpNewCustomer = ({ handleNewCustomer, setToggle }) => {
    const { salonID, isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [selectedItemMenubar, setSelectedItemMenubar] = useState(
        lng('profile')
    )
    const [calenderReserve, setCalenderReserve] = useState('')
    const [branchFormData, setBranchFormData] = useState([])
    const [AccessLevelData, setAccessLevelData] = useState('')

    const MyState = useSelector(
        (state) => state.SalonUserPanelReducer.Salons[0].CRM
    )
    console.log(MyState)
    const fileInputRef = useRef()

    const [customerForm, setCustomerForm] = useState({
        FirstName: '',
        LastName: '',
        PhoneNumber: '',
        email: '',
        images: '',
        BirthDay: '',
        Gender: '',
    })
    const router = useRouter()

    const {
        FirstName,
        LastName,
        PhoneNumber,
        images,
        email,
        BirthDay,
        Gender,
    } = customerForm
    const dispatch = useDispatch()

    const submitHandler = () => {
        // e.preventDefault()
        if (
            !FirstName ||
            !LastName ||
            !email ||
            !PhoneNumber ||
            !BirthDay ||
            !Gender
        )
            return
        // const formData = new FormData()
        // for (let i in customerForm) {
        //     formData.append(i, customerForm[i])
        // }
        // console.log(formData);
        const Data = {
            body: {
                FirstName,
                LastName,
                PhoneNumber,
            },
            salonID,
        }

        console.log(Data.body)

        dispatch(salonAddCustomerAction(Data))
        // setToggle(prev => !prev)
        dispatch(getSalonCRM(Data))
        console.log('dispatch shod')
        router.refresh()
        console.log('refresh')
        handleNewCustomer()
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
    const handleSelectedSmallMenubar = (title) => {
        setSelectedItemMenubar(title)
    }
    console.log(selectedItemMenubar)
    return (
        <div
            className={`relative flex flex-col  !min-h-full items-center  w-full ${isMobile ? 'justify-start min-h-full' : 'justify-center'}`}
        >
            <div
                className={`flex items-center w-full justify-between   ${isMobile ? 'px-3 mt-3' : 'px-6 mt-6'}`}
            >
                <div onClick={handleNewCustomer} className="cursor-pointer ">
                    {isMobile ? (
                        <ArrowRightCircleSVG
                            width="25"
                            height="25"
                            stroke="#004096"
                        />
                    ) : (
                        <ArrowRightCircleSVG
                            width="38"
                            height="38"
                            stroke="#004096"
                        />
                    )}
                </div>
                {isMobile ? (
                    ''
                ) : (
                    <p className="font-bold mb-3 text-center text-darkGray text-[18px] leading-[37px]">
                        {lng('newCustomer')}
                    </p>
                )}
                <div onClick={handleNewCustomer} className="cursor-pointer">
                    {isMobile ? (
                        <CloseCircle width="25" height="25" stroke="#004096" />
                    ) : (
                        <CloseCircle width="38" height="38" stroke="#004096" />
                    )}
                </div>
            </div>
            <div
                className={` gap-7 w-full px-2 ${isMobile ? 'flex flex-col  my-5 ' : 'hidden my-10'}`}
            >
                <SmallMenuSidebar
                    compoName="NewCustomerCompo"
                    selectedItemMenubar={selectedItemMenubar}
                    handleSelectsmallMenubar={setSelectedItemMenubar}
                />
            </div>

            {isMobile ? (
                <p className=" font-semibold text-darkGray text-[12px] ">
                    {lng('addCustomerInfo')}
                </p>
            ) : (
                ''
            )}
            {selectedItemMenubar === 'پروفایل' ? (
                <form
                    // onSubmit={submitHandler}
                    className={` ${isMobile ? 'w-full mt-2' : 'w-[80%] h-[75%] rounded-[20px] mt-14 pt-4 pb-8  border-[1px] border-primary mx-auto '}`}
                >
                    <div
                        className={` w-full flex flex-col gap-2 mt-2 border-primary ${isMobile ? '' : 'border-b-[1px]'}`}
                    >
                        <p className=" flex items-center px-[30px] text-darkGray font-semibold text-[14px]">
                            {lng(selectedItemMenubar)}
                        </p>
                        <p className=" flex items-center px-[30px] text-[#222e4450] text-[12px]">
                            {lng(selectedItemMenubar)} مشتری خود را مدیریت کنید.
                        </p>
                    </div>
                    <div
                        className={`flex relative my-2 ${isMobile ? 'justify-start' : 'justify-center'}`}
                    >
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
                    <div className="flex justify-center flex-col gap-5 items-center m-auto">
                        <Input
                            name="FirstName"
                            placeholder={lng('name')}
                            type="text"
                            value={customerForm.FirstName}
                            changeInputHandler={changeHandler}
                        />
                        <Input
                            name="LastName"
                            placeholder={lng('lastName')}
                            type="text"
                            value={customerForm.LastName}
                            changeInputHandler={changeHandler}
                        />
                        <Input
                            name="PhoneNumber"
                            placeholder={lng('phoneNumber')}
                            type="number"
                            value={customerForm.PhoneNumber}
                            changeInputHandler={changeHandler}
                        />
                        <Input
                            name="email"
                            placeholder={lng('email')}
                            type="email"
                            value={customerForm.email}
                            changeInputHandler={changeHandler}
                        />
                        <Input
                            name="BirthDay"
                            placeholder={lng('birthDate')}
                            type="BirthDay"
                            value={BirthDay}
                            changeInputHandler={changeHandler}
                        />
                        <Input
                            name="Gender"
                            placeholder={lng('Gender')}
                            type="Gender"
                            value={Gender}
                            changeInputHandler={changeHandler}
                        />
                    </div>
                </form>
            ) : null}
            <div className={`px-6 w-full`}>
                {selectedItemMenubar === 'شعبه' && (
                    <Branch
                        branchFormData={branchFormData}
                        setBranchFormData={setBranchFormData}
                    />
                )}

                {selectedItemMenubar === 'تنظیمات' && (
                    <SettingsPersonnel
                        setAccessLevelData={setAccessLevelData}
                        setCalenderReserve={setCalenderReserve}
                        CalenderReserve={calenderReserve}
                    />
                )}
            </div>
            <div className="flex items-center gap-5 justify-between w-full px-[35px] mt-4 text-darkGray text-[12px]">
                <button
                    // type="submit"
                    onClick={submitHandler}
                    className="text-mainWhite  bg-primary rounded-2xl text-[20px] w-[120px] h-[48px]"
                >
                    {lng('add')}
                </button>
                <button className="bg-transparent border-primary border-[1px] text-primary text-[20px] rounded-2xl w-[120px] h-[48px]">
                    ارسال لینک
                </button>
            </div>
            {isMobile ? (
                ''
            ) : (
                <div className="absolute -bottom-10 left-0 w-[300px] h-[750px]">
                    <img src="/icon/page/waving-hand.png" alt="standing" />
                </div>
            )}
        </div>
    )
}

export default LeftSidePopUpNewCustomer
