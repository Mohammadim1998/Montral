'use client'

import { useState } from 'react'
import { useDispatch } from 'react-redux'
//redux
import { UserGusetOTPAction, UserLoginOTPAction } from '@src/FrontHelpers/redux/User/UserAction'
import ContactSVG from '@src/FrontHelpers/images/dashboardImages/ContactSVG'

export default function LoginForm({
    onSwitch,
    mobileNumber,
    setRegisterStep,
    setMobileNumber,
    setTimer,
    validatePhoneNumber
}) {
    const [error, setError] = useState('')

    const dispatch = useDispatch()

   

   const submitHandler = async (e) => {
    e.preventDefault()

    if (!validatePhoneNumber(mobileNumber)) {
        setError('شماره موبایل وارد شده معتبر نیست')
        return
    }

    setError('')

    const ReqBody = {
        body: {
            PhoneNumber: mobileNumber,
        },
    }

    try {
        const data = await dispatch(UserLoginOTPAction(ReqBody))

        if (data === true) {
            setTimer(120)
            setRegisterStep(4)
        }
    } catch (err) {
        if (
            err?.response?.status === 404 &&
            err?.response?.data?.message === 'UserNotFound'
        ) {
            setError('این شماره هنوز ثبت‌نام نشده است. لطفاً ابتدا ثبت‌نام کنید.')
        } else {
            setError('ارسال کد با خطا مواجه شد. لطفاً دوباره تلاش کنید.')
        }
    }
}


    return (
        <>
            <div className="bg-white p-4 rounded-[15px] shadow w-[90%] sm:w-full md:w-[460px] h-[48px] md:h-[58px] text-center text-[#53565D]">
                <p className="text-xs md:text-sm">
                    هنوز ثبت نام نکرده‌اید؟ برای ثبت نام رایگان{' '}
                    <button
                        onClick={onSwitch}
                        className="text-[#004096] underline"
                    >
                        کلیک کنید
                    </button>
                </p>
            </div>

            <form
                onSubmit={submitHandler}
                className="bg-white p-6 shadow w-[90%] sm:w-full md:w-[460px] rounded-[15px] space-y-4"
            >
                <h2 className="text-center text-[#53565D] text-sm md:text-lg font-semibold py-2 md:py-4">
                    ورود / ثبت نام
                </h2>

                <div className="relative w-full">
                    <input
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        dir={mobileNumber ? 'ltr' : 'rtl'}
                        type="text"
                        placeholder="شماره تماس خود را وارد نمایید"
                        className={`w-full pl-10 pr-8 h-[44px] md:h-[54px] bg-[#F8F9FA] rounded-[10px] text-[#757575] text-xs md:text-sm ${error ? 'border-[2px] border-rose-300' : ''}`}
                    />
                    <div className="absolute top-1/2 right-2 -translate-y-1/2 text-[#757575]">
                        <ContactSVG width='20' height='20' stroke='#C9C9C9' className="w-4 h-4" />
                    </div>
                </div>

                {error && (
                    <p className="text-rose-400 text-xs text-right">{error}</p>
                )}

                <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 rounded-[10px] text-xs md:text-sm h-[44px] md:h-[54px]"
                >
                    ورود
                </button>

                <p className="text-xs md:text-[12px] text-[#A6A6A6] text-center py-2 md:py-4">
                    ورود شما به معنای پذیرش شرایط بیتیفو و قوانین حریم‌ خصوصی
                    است.
                </p>
            </form>
        </>
    )
}
