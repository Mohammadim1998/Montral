'use client'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import './ConfirmOtpLogin.css'
import OTPInput from 'react-otp-input'
import { useDispatch } from 'react-redux'
import {
    editUserDataWithAddSalonAction,
    UserLoginAction,
    UserLoginWithOtpAction,
} from '@src/FrontHelpers/redux/User/UserAction'
import RegistrationSuccessModal from '../RegistrationSuccessModal/RegistrationSuccessModal'
import { useContext, useEffect, useState } from 'react'
import RegistrationErrorModal from '../RegistrationErrorModal/RegistrationErrorModal'
import { useRouter } from 'next/navigation'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

export default function ConfirmOtpLogin({
    setRegisterStep,
    mobileNumber,
    otp,
    setOtp,
    timer,
    setTimer,
    showModal,
    setShowModal,
    checkToken,
}) {
    const lng = FrontLang('login-register')
    const { updateUser } = useContext(BusinessDashboard)

    const [errorMessage, setErrorMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    }

    const dispatch = useDispatch()
    const router = useRouter()

    const handleForwardCode = async () => {
        setErrorMessage(false)
        setOtp('')
        const ReqBody = {
            body: {
                PhoneNumber: mobileNumber,
            },
        }
        await dispatch(UserLoginAction(ReqBody))
    }

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1)
            }, 1000)
            return () => clearInterval(interval)
        }
    }, [timer, setTimer])
    const loginHandler = async (e) => {
        e.preventDefault()
        setLoading(true)
        setErrorMessage('')

        const ReqBody = {
            body: {
                PhoneNumber: mobileNumber,
                OTPCode: otp,
            },
        }

        try {
            const data = await dispatch(UserLoginWithOtpAction(ReqBody))

            if (!data?.token) {
                throw new Error('Login failed: no token returned')
            }

            if (data.status !== 'verified') {
                setErrorMessage('این حساب هنوز تایید نشده است.')
                setLoading(false)
                return
            }

            updateUser({
                role: data.role,
                accessLevel: data.accessLevel,
                token: data.token,
                userID: data.userID,
                salonId: data.salonId,
                status: data.status,
            })

            dispatch({ type: 'SET_USER', payload: data })

            router.push('/fa/business-dashboard')
        } catch (err) {
            const msg = err?.response?.data?.message
            if (msg === 'wrongOTPCode') {
                setErrorMessage('کد وارد شده اشتباه است.')
            } else if (msg === 'getNewOtpCode') {
                setErrorMessage('کد منقضی شده. لطفاً کد جدید دریافت کنید.')
            } else if (msg === 'user not exist') {
                setErrorMessage('کاربر یافت نشد. لطفاً ابتدا ثبت‌نام کنید.')
            } else {
                setErrorMessage('خطا در تأیید کد. لطفاً دوباره تلاش کنید.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {showModal && (
                <RegistrationSuccessModal
                    onClose={() => setShowModal(false)}
                    checkToken={checkToken}
                />
            )}

            {errorMessage && (
                <RegistrationErrorModal
                    message={errorMessage}
                    onClose={() => setErrorMessage(false)}
                    handleForwardCode={handleForwardCode}
                />
            )}
            {loading && (
                <div className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
                    <span className="loader w-10 h-10 border-4 border-[#003B95] border-t-transparent rounded-full animate-spin"></span>
                </div>
            )}

            <form
                onSubmit={loginHandler}
                className="bg-white p-8 rounded-[15px] shadow w-[90%] sm:w-full md:w-[460px] text-center text-[#53565D]"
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

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#003B95] text-white py-2 rounded-md hover:bg-blue-800 transition text-sm md:text-base lg:text-lg flex justify-center items-center"
                >
                    {loading ? (
                        <span className="loader w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                        'تایید'
                    )}
                </button>
            </form>
        </>
    )
}
