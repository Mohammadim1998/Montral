'use client'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { UserRegisterOTPAction } from '@src/FrontHelpers/redux/User/UserAction'

export default function RegisterNumber({
    onSwitch,
    setRegisterStep,
    // setError,
    mobileNumber,
    setMobileNumber,
    fullName,
    setFullname,
    validatePhoneNumber,
}) {
    const lng = FrontLang('login-register')
    const [error, setError] = useState('')

    const dispatch = useDispatch()
    const submitHandler = async (e) => {
        e.preventDefault()
        if (!validatePhoneNumber(mobileNumber)) {
            setError('شماره موبایل وارد شده معتبر نیست')
            return
        }

        setError('')
        if (!mobileNumber) return setError(true)

        const ReqBody = {
            body: {
                PhoneNumber: mobileNumber,
            },
        }

        const data = await dispatch(UserRegisterOTPAction(ReqBody))

        if (data) {
            setRegisterStep(3)
        }
    }

    return (
        <>
            <div className="bg-white p-4 rounded-[15px] shadow w-[90%] sm:w-full md:w-[460px] h-[48px] md:h-[58px] text-center text-[#53565D]">
                <p className="mb-2 text-xs md:text-sm">
                    {lng('haveAccount')} {lng('forLogin')}{' '}
                    <button
                        onClick={onSwitch}
                        className="text-[#004096] underline"
                    >
                        {lng('click')}
                    </button>
                </p>
            </div>

            <form
                onSubmit={submitHandler}
                className="bg-white p-6 shadow w-[90%] sm:w-full md:w-[460px] h-[320px] space-y-4 rounded-[15px]"
            >
                <h2 className="text-center text-[#53565D] text-md md:text-lg font-semibold pb-4">
                    {lng('register')}
                </h2>

                <input
                    type="text"
                    placeholder={lng('enterInfo')}
                    className="w-full px-4 py-2 bg-[#F8F9FA] text-[#757575] h-[44px] md:h-[54px] font-normal text-xs md:text-sm rounded-[10px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={fullName}
                    onChange={(e) => setFullname(e.target.value)}
                />

                <input
                    type="text"
                    placeholder={lng('enterNumber')}
                    dir={mobileNumber ? 'ltr' : 'rtl'}
                    className={`w-full px-4 py-2 bg-[#F8F9FA] text-[#757575] h-[44px] md:h-[54px] font-normal text-xs md:text-sm rounded-[10px]  ${error ? 'border-[2px] border-rose-300' : 'focus:outline-none focus:ring-2 focus:ring-blue-400'}`}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                />
                {error && (
                    <p className="text-rose-400 text-xs text-right">{error}</p>
                )}
                <button
                    onClick={submitHandler}
                    className="w-full bg-primary text-white py-2 h-[44px] md:h-[54px] rounded-[10px] hover:bg-blue-800 text-xs md:text-sm "
                >
                    {lng('register')}
                </button>
            </form>
        </>
    )
}
