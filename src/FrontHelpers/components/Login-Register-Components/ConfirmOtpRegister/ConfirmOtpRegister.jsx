'use client'

import { useEffect, useState, useContext } from 'react'
import { useDispatch } from 'react-redux'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import './ConfirmOtpRegister.css'
import OTPInput from 'react-otp-input'
import {
    UserRegisterAction,
    editUserDataWithAddSalonAction,
} from '@src/FrontHelpers/redux/User/UserAction'
import RegistrationSuccessModal from '../RegistrationSuccessModal/RegistrationSuccessModal'
import RegistrationErrorModal from '../RegistrationErrorModal/RegistrationErrorModal'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

export default function ConfirmOtpRegister({
    registerStep,
    setRegisterStep,
    mobileNumber,
    otp,
    setOtp,
    timer,
    setTimer,
    checkToken,
    showModal,
    setShowModal,
    loading,
    fullName,
}) {
    const lng = FrontLang('login-register')
    const [errorMessage, setErrorMessage] = useState('')
    const dispatch = useDispatch()

    const { updateUser } = useContext(BusinessDashboard)

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    }

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1)
            }, 1000)

            return () => clearInterval(interval)
        }
    }, [timer, setTimer])

    const handleForwardCode = async () => {
        setErrorMessage('')
        setOtp('')

        const ReqBody = {
            body: {
                PhoneNumber: mobileNumber,
            },
        }

        await dispatch(UserRegisterAction(ReqBody))
        // Optional: setTimer(120)
    }

   const registerHandler = async (e) => {
  e.preventDefault()
  setErrorMessage('')

  const ReqBody = {
    body: {
      PhoneNumber: mobileNumber,
      isBusiness: true,
      OTPCode: otp,
    },
  }

  const data = await dispatch(UserRegisterAction(ReqBody))
  const msg = data?.message

  if (msg === 'wrongOTPCode') {
    setErrorMessage('کد وارد شده اشتباه است.')
    return
  }
  if (msg === 'getNewOtpCode') {
    setErrorMessage('کد منقضی شده. لطفاً کد جدید دریافت کنید.')
    return
  }
  if (msg === 'user exist') {
    setErrorMessage('کاربر قبلاً ثبت‌نام کرده است.')
    return
  }
  if (!data?.token || !data?.userID) {
    setErrorMessage('خطا در ثبت‌نام. لطفاً دوباره تلاش کنید.')
    return
  }

  // ✅ فقط وقتی همه‌چی درست بود سالن بساز
  const salonReq = {
    body: {
      FullName: fullName,
      SalonName: fullName,
    },
  }

  const salonData = await dispatch(editUserDataWithAddSalonAction(salonReq))

  if (!salonData?.Salon?._id) {
    console.warn('❌ سالن ساخته نشد یا آی‌دی برگشت داده نشد')
  }

  // ✅ حالا یوزر و سالن رو ذخیره کن
  updateUser({
    role: data.role,
    accessLevel: data.accessLevel,
    token: data.token,
    userID: data.userID,
    salonId: salonData?.Salon?._id,
  })

  setShowModal(true)
}


    return (
        <>
            {errorMessage && (
                <div>
                    <RegistrationErrorModal
                        onClose={() => setErrorMessage('')}
                        handleForwardCode={handleForwardCode}
                    />
                </div>
            )}

            {showModal && (
                <div>
                    <RegistrationSuccessModal
                        onClose={() => setShowModal(false)}
                        checkToken={checkToken}
                        loading={loading}
                    />
                </div>
            )}

            <form
                onSubmit={registerHandler}
                className="relative z-10 bg-white p-8 rounded-[15px] shadow w-[90%] sm:w-full md:w-[460px] text-center text-[#53565D]"
            >
                <div
                    onClick={() => setRegisterStep(1)}
                    className="text-xs md:text-sm text-gray-500 mb-4 text-right cursor-pointer"
                >
                    → اصلاح شماره
                </div>

                <h2 className="text-sm md:text-base lg:text-lg font-semibold text-[#53565D] mb-2 text-right">
                    کد تایید را وارد نمایید
                </h2>

                <p className="text-sm md:text-base lg:text-lg text-gray-500 mb-4 text-right">
                    کد تایید برای شماره {mobileNumber} پیامک شد.
                </p>

                <div className="inputOtpStyle w-full flex justify-center my-10 ">
                    <OTPInput
                        value={otp}
                        onChange={setOtp}
                        numInputs={5}
                        inputStyle={{
                            width: '50px !important',
                            height: '50px',
                            backgroundColor: '#F8F9FA',
                            borderRadius: '10px',
                        }}
                        renderSeparator={<span></span>}
                        renderInput={(props) => <input {...props} />}
                    />
                </div>

                <p
                    onClick={handleForwardCode}
                    className="text-xs md:text-base lg:text-lg text-[#FB4B4B] mb-4 cursor-pointer"
                >
                    دریافت مجدد کد
                </p>

                <p className="text-xs md:text-base lg:text-lg text-gray-400 mb-4">
                    {formatTime(timer)} ثانیه مانده تا دریافت مجدد کد
                </p>

                <button
                    type="submit"
                    className="w-full bg-[#003B95] text-white py-2 rounded-md hover:bg-blue-800 transition text-sm md:text-base lg:text-lg"
                >
                    تایید
                </button>
            </form>
        </>
    )
}
