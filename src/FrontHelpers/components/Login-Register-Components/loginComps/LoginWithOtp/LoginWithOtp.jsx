import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { UserGusetOTPAction } from '../../../../redux/User/UserAction'
import axios from 'axios'
import { useRouter } from 'next/navigation'

const LoginWithOtp = ({
    setTimer,
    loginForm,
    changLoginFormHandler,
    setLoginType,
    setStep,
    isMobile,
}) => {
    const dispatch = useDispatch()

    const handleForwardCode = async (e) => {
        e.preventDefault()
        const ReqBody = {
            body: {
                PhoneNumber: loginForm.PhoneNumber,
            },
        }

        const data = await dispatch(UserGusetOTPAction(ReqBody))
        if (data) {
            setTimer(120)
        }
        setStep(2)
    }
const router = useRouter()
useEffect(() => {
    const token = localStorage.getItem('Token')
    if (token) {
        router.push('/fa/business-dashboard')
    }
}, [router])

//   useEffect(() => {
//         const validateToken = async () => {
//             try {
//                 const token = localStorage.getItem('Token')
//                 if (!token) {
//                     router.push('/fa/login')
//                     return
//                 }

//                 const res = await axios.get('/api/Validate-token', {
//                     headers: {
//                         'x-auth-user-token': token,
//                     },
//                 })

//                 if (res.data.status) {
//                     router.push('/fa/business-dashboard')
//                 } else {
//                     localStorage.removeItem('Token')
//                     router.push('/fa/login')
//                 }
//             } catch (err) {
//                 localStorage.removeItem('Token')
//                 router.push('/fa/login')
//             }
//         }

//         validateToken()
//     }, [router])
    return (
        <>
            <div className="flex text-[24px] gap-x-1 text-[#004096] mt-5 justify-center">
                <strong className="text-center">ورود</strong>
                <span>|</span>
                <strong className="text-center">ثبت نام</strong>
            </div>
            <p className="text-[18px] text-primary text-center">
                برای ادامه شماره تماس را وارد کنید{' '}
            </p>

            <div
                className="cursor-pointer"
                onClick={() => setLoginType('withOTP')}
            ></div>
            <div className="mt-6 flex flex-col items-center gap-[32px]">
                <input
                    name="PhoneNumber"
                    value={loginForm.PhoneNumber}
                    onChange={(e) => changLoginFormHandler(e)}
                    placeholder="شماره تماس خود را وارد کنید"
                    type="text"
                    className="bg-transparent w-full h-[56px] mt-5 px-3 border-[1px] border-gray-300 rounded-[12px] placeholder:text-gray-400 placeholder:text-[12px]"
                />
                <button
                    onClick={handleForwardCode}
                    className={`w-full h-[56px] bg-primaryLess text-[#2E303B] rounded-[12px] px-[5%]
                      ${loginForm.PhoneNumber.length ? 'bg-[#1e6acc] cursor-pointer' : 'bg-primaryLess cursor-not-allowed'}
                    `}
                >
                    تایید و دریافت کد
                </button>
                <p className="text-center !text-[16px] font-normal text-[#5B6176]">
                    ورود شما به معنای پذیرش شرایط بیتیفو و قوانین حریم خصوصی است
                </p>
            </div>
        </>
    )
}

export default LoginWithOtp
