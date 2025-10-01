'use client'
import React, { useState, useEffect } from 'react'
import './ConfirmNumber.css'
import RegisterWrapper from '../../RegisterWrapper/RegisterWrapper'
import OTPInput from 'react-otp-input'
import { useDispatch } from 'react-redux'
import {
    UserGusetOTPAction,
    UserLoginWithOtpAction,
    UserRegisterAction,
} from '../../../../redux/User/UserAction'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const ConfirmNumber = ({
    mobileNumber,
    Otp,
    setOtp,
    setStep,
    timer,
    setTimer,
    setLoginType,
    sendLoginForm,
    isMobile,
}) => {
    const lng = FrontLang('login-register')
    const dispatch = useDispatch()

    useEffect(() => {
        if (timer > 0) {
            const intervalId = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1)
            }, 1000)

            return () => clearInterval(intervalId)
        }
    }, [timer])

    const formatTime = (timeInSeconds) => {
        const minutes = Math.floor(timeInSeconds / 60)
        const seconds = timeInSeconds % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }
    console.log(Otp)
    const registerHandler = async () => {
        const ReqBody = {
            body: {
                PhoneNumber: mobileNumber,
                OTPCode: Otp,
            },
        }
        const data = await dispatch(UserLoginWithOtpAction(ReqBody))
    }

    const backHandler = () => {
        setLoginType('withPass')
        setStep(1)
    }

    return (
        <>
            <div className="flex flex-col justify-between items-center ">
                <div className="flex flex-col gap-x-1 text-[18px] text-[#004096] justify-between items-center py-5">
                    <strong className="">اعتبارسنجی</strong>
                    <div className="flex text-[12px] text-[#9095AA] flex-col justify-center items-center mt-2">
                        <p>
                            کد ارسال شده به شماره
                            <span className="text-[#444859] cursor-pointer">
                                {' '}
                                {mobileNumber}
                            </span>{' '}
                            را وارد کنید
                        </p>
                        <p>
                            شماره اشتباه است؟
                            <span
                                onClick={() => setStep(1)}
                                className="text-[#4EA999] cursor-pointer"
                            >
                                اصلاح شماره تماس
                            </span>
                        </p>
                    </div>
                </div>
                <div className="inputOtpStyle mt-10 ">
                    <OTPInput
                        value={Otp}
                        onChange={setOtp}
                        numInputs={5}
                        renderSeparator={<span></span>}
                        renderInput={(props) => <input {...props} />}
                    />
                </div>

                <div className="w-full flex flex-col items-center my-4">
                    <button
                        onClick={registerHandler}
                        className={`w-full h-[40px]  text-[#2E303B] rounded-[12px] text-[12px] 
                        ${Otp.length ? 'bg-[#004096] text-mainWhite' : 'bg-primaryLess'}
                        `}
                    >
                        تایید و ادامه
                    </button>
                </div>
            </div>
            <div className="cursor-pointer" onClick={backHandler}>
                <p className="text-[16px] font-medium text-center text-[#004096]">
                    ورود با کلمه عبور
                </p>
            </div>
        </>
    )
}

export default ConfirmNumber
