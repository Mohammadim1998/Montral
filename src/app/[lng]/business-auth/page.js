'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import AuthWrapper from '@src/FrontHelpers/components/Login-Register-Components/AuthWrapper/AuthWrapper'
import LoginForm from '@src/FrontHelpers/components/Login-Register-Components/LoginForm/LoginForm'
import RegisterNumber from '@src/FrontHelpers/components/Login-Register-Components/RegisterNumber/RegisterNumber'
import ConfirmOtpRegister from '@src/FrontHelpers/components/Login-Register-Components/ConfirmOtpRegister/ConfirmOtpRegister'
import ConfirmOtpLogin from '@src/FrontHelpers/components/Login-Register-Components/ConfirmOtpLogin/ConfirmOtpLogin'

export default function AuthSwitcher() {
    const [registerStep, setRegisterStep] = useState(1)
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)
    const [mobileNumber, setMobileNumber] = useState('')
    const [fullName, setFullname] = useState('')
    const [otp, setOtp] = useState('')
    const [numInputs, setNumInputs] = useState(0)
    const [timer, setTimer] = useState(120)
    const [showModal, setShowModal] = useState(false)

    const router = useRouter()

    //when user uses persian keyboard
    const persianToEnglishDigits = (str) => {
        return str
            .replace(/[\u06F0-\u06F9]/g, (d) =>
                String.fromCharCode(d.charCodeAt(0) - 1728)
            )
            .replace(/[\u0660-\u0669]/g, (d) =>
                String.fromCharCode(d.charCodeAt(0) - 1584)
            )
    }
    //regex phone number
    const validatePhoneNumber = (phone) => {
        const englishPhone = persianToEnglishDigits(phone)
        const regex = /^(\+98|0)?9\d{9}$/
        return regex.test(englishPhone)
    }

    const handleBack = () => {
        if (registerStep === 1) {
            router.push('/entry/')
        } else {
            setRegisterStep((prev) => Math.max(1, prev - 1))
            setMobileNumber('')
            setFullname('')
        }
    }
    const checkToken = async () => {
        const token = localStorage.getItem('Token')
        if (!token) return

        try {
            setLoading(true)
            const res = await axios.get('/api/auth/validate-token/', {
                headers: {
                    'x-auth-user-token': token,
                },
            })

            if (res.data.status === true) {
                router.push('/fa/business-dashboard')
            } else {
                localStorage.removeItem('Token')
            }
            // setLoading(false)
        } catch (err) {
            console.error('خطا در بررسی توکن:', err)
            localStorage.removeItem('Token')
        }
    }
    return (
        <AuthWrapper onBack={handleBack}>
            {registerStep === 1 && (
                <LoginForm
                    mobileNumber={mobileNumber}
                    setMobileNumber={setMobileNumber}
                    registerStep={registerStep}
                    setRegisterStep={setRegisterStep}
                    timer={timer}
                    setTimer={setTimer}
                    onSwitch={() => {
                        setRegisterStep(2)
                        setMobileNumber('')
                    }}
                    checkToken={checkToken}
                    validatePhoneNumber={validatePhoneNumber}
                />
            )}
            {registerStep === 4 && (
                <ConfirmOtpLogin
                    setRegisterStep={setRegisterStep}
                    mobileNumber={mobileNumber}
                    otp={otp}
                    setOtp={setOtp}
                    numInputs={numInputs}
                    setNumInputs={setNumInputs}
                    timer={timer}
                    setTimer={setTimer}
                    showModal={showModal}
                    setShowModal={setShowModal}
                    checkToken={checkToken}
                />
            )}
            {registerStep === 2 && (
                <RegisterNumber
                    registerStep={registerStep}
                    error={error}
                    setError={setError}
                    setRegisterStep={setRegisterStep}
                    mobileNumber={mobileNumber}
                    setMobileNumber={setMobileNumber}
                    fullName={fullName}
                    setFullname={setFullname}
                    onSwitch={() => {
                        setRegisterStep(1)
                        setMobileNumber('')
                    }}
                    checkToken={checkToken}
                    validatePhoneNumber={validatePhoneNumber}
                />
            )}
            {registerStep === 3 && (
                <ConfirmOtpRegister
                    setRegisterStep={setRegisterStep}
                    mobileNumber={mobileNumber}
                    otp={otp}
                    setOtp={setOtp}
                    numInputs={numInputs}
                    setNumInputs={setNumInputs}
                    timer={timer}
                    setTimer={setTimer}
                    registerStep={registerStep}
                    checkToken={checkToken}
                    showModal={showModal}
                    setShowModal={setShowModal}
                    loading={loading}
                    fullName={fullName}
                />
            )}
        </AuthWrapper>
    )
}
